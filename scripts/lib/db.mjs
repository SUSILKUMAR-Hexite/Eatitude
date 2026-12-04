/**
 * Shared setup for the blog scripts: reads .env.local / .env (an already-set
 * DATABASE_URL wins), connects with the same SSL rules as the website, and
 * creates any missing tables from app/lib/cms/db.ts.
 */
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "../..");

for (const f of [".env.local", ".env"]) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) continue;
  for (const m of fs.readFileSync(p, "utf8").matchAll(/^([A-Z0-9_]+)=(.*)$/gm)) process.env[m[1]] ??= m[2].trim();
}

function dbConfig(url) {
  const local = /\/\/([^@/]*@)?(localhost|127\.0\.0\.1)(:|\/|$)/.test(url) || /sslmode=disable/.test(url);
  const connectionString = url.replace(/([?&])sslmode=[^&]*&?/, "$1").replace(/[?&]$/, "");
  if (local) return { connectionString };
  const ca = process.env.DATABASE_CA_FILE;
  return { connectionString, ssl: ca ? { ca: fs.readFileSync(ca, "utf8"), rejectUnauthorized: true } : { rejectUnauthorized: false } };
}

export async function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is not set");
    process.exit(1);
  }
  const db = new pg.Client(dbConfig(url));
  await db.connect();
  const dbTs = fs.readFileSync(path.join(ROOT, "app/lib/cms/db.ts"), "utf8");
  await db.query("begin");
  await db.query("select pg_advisory_xact_lock(724119001)"); // same lock as app/lib/cms/db.ts
  await db.query(dbTs.match(/export const SCHEMA = `([\s\S]*?)`;/)[1]);
  await db.query("commit");
  const host = new URL(url.replace(/^postgres(ql)?:/, "http:")).hostname;
  console.log(`Database: ${host}`);
  return db;
}
