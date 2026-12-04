#!/usr/bin/env node
/**
 * Create an admin user, or reset an existing user's password.
 *
 *   node scripts/cms-user.mjs <email> [name] [--role admin|editor]
 *
 * The password is asked for on the terminal (or read from CMS_USER_PASSWORD),
 * so it never lands in shell history. Needs DATABASE_URL (.env.local is read).
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import readline from "node:readline";
import pg from "pg";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
for (const f of [".env.local", ".env"]) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) continue;
  for (const m of fs.readFileSync(p, "utf8").matchAll(/^([A-Z0-9_]+)=(.*)$/gm)) process.env[m[1]] ??= m[2].trim();
}

const args = process.argv.slice(2);
const roleIdx = args.indexOf("--role");
const role = roleIdx >= 0 ? args.splice(roleIdx, 2)[1] : "admin";
const [email, ...nameParts] = args;
if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !["admin", "editor"].includes(role)) {
  console.error("Usage: node scripts/cms-user.mjs <email> [name] [--role admin|editor]");
  process.exit(1);
}

const ask = (q) =>
  new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => rl.output.write(s.includes(q) ? s : "*");
    rl.question(q, (a) => (rl.close(), process.stdout.write("\n"), resolve(a)));
  });

const password = process.env.CMS_USER_PASSWORD || (await ask("Password (10+ characters): "));
if (password.length < 10) {
  console.error("Password must be at least 10 characters.");
  process.exit(1);
}

// Same format as app/lib/cms/auth.ts hashPassword().
const N = 16384, R = 8, P = 1;
const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync(password, salt, 64, { N, r: R, p: P });
const stored = `scrypt$${N}$${R}$${P}$${salt.toString("base64")}$${hash.toString("base64")}`;

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}
function dbConfig(url) {
  const local = /\/\/([^@/]*@)?(localhost|127\.0\.0\.1)(:|\/|$)/.test(url) || /sslmode=disable/.test(url);
  const connectionString = url.replace(/([?&])sslmode=[^&]*&?/, "$1").replace(/[?&]$/, "");
  if (local) return { connectionString };
  const ca = process.env.DATABASE_CA_FILE;
  return { connectionString, ssl: ca ? { ca: fs.readFileSync(ca, "utf8"), rejectUnauthorized: true } : { rejectUnauthorized: false } };
}
const db = new pg.Client(dbConfig(url));
await db.connect();
const dbTs = fs.readFileSync(path.join(ROOT, "app/lib/cms/db.ts"), "utf8");
await db.query("begin");
await db.query("select pg_advisory_xact_lock(724119001)"); // same lock as app/lib/cms/db.ts
await db.query(dbTs.match(/export const SCHEMA = `([\s\S]*?)`;/)[1]);
await db.query("commit");
const { rows } = await db.query(
  `insert into cms_users (email, name, password_hash, role) values (lower($1), $2, $3, $4)
   on conflict (email) do update set password_hash = excluded.password_hash, role = excluded.role, active = true,
     name = case when excluded.name = '' then cms_users.name else excluded.name end
   returning id, (xmax = 0) as created`,
  [email, nameParts.join(" "), stored, role],
);
await db.query("delete from cms_sessions where user_id = $1", [rows[0].id]);
await db.end();
console.log(`${rows[0].created ? "Created" : "Updated"} ${role} ${email.toLowerCase()}`);
