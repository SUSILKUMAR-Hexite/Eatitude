import { headers } from "next/headers";
import { clearFailures, isLocked, login, noteFailure } from "@/lib/cms/auth";

/** POST { userName (email), passWord } → sets the admin session cookie. */
export async function POST(req: Request) {
  const { userName, passWord } = await req.json().catch(() => ({}));
  if (typeof userName !== "string" || typeof passWord !== "string" || !userName || !passWord) {
    return Response.json({ success: false, error: "Enter your email and password." }, { status: 400 });
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const keys = [`email:${userName.toLowerCase()}`, `ip:${ip}`];
  if (keys.some(isLocked)) {
    return Response.json({ success: false, error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }

  let user;
  try {
    user = await login(userName, passWord);
  } catch (e) {
    // Database unreachable or misconfigured: not the user's fault, don't count it.
    console.error("[admin login]", e);
    return Response.json(
      { success: false, error: "The server can't reach the database right now. Check DATABASE_URL on the server." },
      { status: 503 },
    );
  }
  if (!user) {
    keys.forEach(noteFailure);
    return Response.json({ success: false, error: "Invalid email or password." }, { status: 401 });
  }
  keys.forEach(clearFailures);
  return Response.json({ success: true });
}
