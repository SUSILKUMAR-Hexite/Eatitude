import "server-only";
import crypto from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { query, one } from "./db";

/**
 * Admin sign-in. Passwords are hashed with scrypt; sessions are random tokens
 * whose SHA-256 is stored in cms_sessions, sent as an httpOnly cookie.
 *
 * Roles: "admin" (everything, including users and settings) and "editor"
 * (content, blog, media and leads).
 */
export const SESSION_COOKIE = "eat_admin";
const SESSION_DAYS = 7;

export type Role = "admin" | "editor";
export type AdminUser = { id: number; email: string; name: string; role: Role };

const scrypt = promisify(crypto.scrypt) as (pw: string, salt: Buffer, keylen: number, opts: crypto.ScryptOptions) => Promise<Buffer>;
const N = 16384, R = 8, P = 1, KEYLEN = 64;

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password, salt, KEYLEN, { N, r: R, p: P });
  return `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [alg, n, r, p, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64");
  const actual = await scrypt(password, Buffer.from(salt, "base64"), expected.length, { N: +n, r: +r, p: +p });
  return crypto.timingSafeEqual(actual, expected);
}

export const passwordProblem = (pw: string) =>
  pw.length < 10 ? "Use at least 10 characters." : pw.length > 200 ? "Password is too long." : null;

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

/* ---------- brute-force protection (per email + per IP, in memory) ---------- */
const failures = new Map<string, { count: number; until: number }>();
const WINDOW = 15 * 60_000, MAX_FAILS = 5;
export const isLocked = (key: string) => (failures.get(key)?.until ?? 0) > Date.now();
export const noteFailure = (key: string) => {
  const f = failures.get(key);
  const count = f && f.until > Date.now() - WINDOW ? f.count + 1 : 1;
  failures.set(key, { count, until: count >= MAX_FAILS ? Date.now() + WINDOW : Date.now() });
};
export const clearFailures = (key: string) => failures.delete(key);

/* ---------- sessions ---------- */

export async function login(email: string, password: string): Promise<AdminUser | null> {
  const user = await one<AdminUser & { password_hash: string; active: boolean }>(
    "select id, email, name, role, password_hash, active from cms_users where lower(email) = lower($1)",
    [email.trim()],
  );
  // Always run a hash so response time does not reveal whether the email exists.
  const ok = user ? await verifyPassword(password, user.password_hash) : (await hashPassword(password), false);
  if (!user || !ok || !user.active) return null;

  const token = crypto.randomBytes(32).toString("base64url");
  await query("delete from cms_sessions where expires_at < now()");
  await query("insert into cms_sessions (token_hash, user_id, expires_at) values ($1, $2, now() + $3::interval)", [
    sha256(token),
    user.id,
    `${SESSION_DAYS} days`,
  ]);
  await query("update cms_users set last_login = now() where id = $1", [user.id]);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await query("delete from cms_sessions where token_hash = $1", [sha256(token)]).catch(() => {});
  jar.delete(SESSION_COOKIE);
}

/** Sign the user out on every other device (keeps the current session). */
export async function endOtherSessions(userId: number) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value ?? "";
  await query("delete from cms_sessions where user_id = $1 and token_hash <> $2", [userId, sha256(token)]);
}

/** The signed-in user, or null. */
export async function currentUser(): Promise<AdminUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    return await one<AdminUser>(
      `select u.id, u.email, u.name, u.role from cms_sessions s join cms_users u on u.id = s.user_id
       where s.token_hash = $1 and s.expires_at > now() and u.active`,
      [sha256(token)],
    );
  } catch {
    return null;
  }
}

/** For admin pages: the signed-in user, or a redirect to the login page. */
export async function requireUser(role?: Role): Promise<AdminUser> {
  const user = await currentUser();
  if (!user) redirect("/admin");
  if (role === "admin" && user.role !== "admin") redirect("/admin/dashboard");
  return user;
}

/** For API routes / server actions: the user, or an error to return. */
export async function apiUser(role?: Role): Promise<AdminUser | Response> {
  const user = await currentUser();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  if (role === "admin" && user.role !== "admin") return Response.json({ error: "Admins only" }, { status: 403 });
  return user;
}
