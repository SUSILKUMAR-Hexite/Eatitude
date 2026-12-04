/**
 * Blog API integration test, run against a running site:
 *
 *   npm run dev                      # in another terminal
 *   npm run test:api                 # BASE_URL defaults to http://localhost:3000
 *
 * It signs in as a temporary admin (created directly in the database and
 * removed afterwards) and cleans up every article and category it makes.
 * It never submits a real enquiry, so no email is sent.
 */
import crypto from "node:crypto";
import { test, after, before } from "node:test";
import assert from "node:assert/strict";
import { connect } from "./lib/db.mjs";

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const tag = crypto.randomBytes(3).toString("hex");
const db = await connect();

let userId;
let cookie;
const postIds = [];
const catIds = [];

before(async () => {
  try {
    await fetch(BASE, { signal: AbortSignal.timeout(60_000) });
  } catch {
    throw new Error(`The site is not running at ${BASE}. Start it with "npm run dev" or set BASE_URL.`);
  }
  userId = (
    await db.query("insert into cms_users (email, name, password_hash, role) values ($1, 'API test', 'x', 'admin') returning id", [
      `api-test-${tag}@example.invalid`,
    ])
  ).rows[0].id;
  const token = crypto.randomBytes(32).toString("base64url");
  await db.query("insert into cms_sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '1 hour')", [
    crypto.createHash("sha256").update(token).digest("hex"),
    userId,
  ]);
  cookie = `eat_admin=${token}`;
});

after(async () => {
  for (const id of postIds) await db.query("delete from blog_posts where id = $1", [id]);
  if (catIds.length) {
    const row = (await db.query("select value from cms_settings where key = 'blog_categories'")).rows[0];
    if (row) {
      const items = (row.value.items ?? []).filter((c) => !catIds.includes(c.id));
      await db.query("update cms_settings set value = $1 where key = 'blog_categories'", [JSON.stringify({ ...row.value, items })]);
    }
  }
  if (userId) await db.query("delete from cms_users where id = $1", [userId]);
  await db.end();
});

async function call(method, path, { body, auth = false } = {}) {
  const res = await fetch(BASE + path, {
    method,
    redirect: "manual",
    headers: { ...(body && { "Content-Type": "application/json" }), ...(auth && { Cookie: cookie }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {}
  return { status: res.status, json, headers: res.headers };
}

async function newPost(fields) {
  const r = await call("POST", "/api/admin/blogs", { auth: true, body: fields });
  assert.equal(r.status, 201, JSON.stringify(r.json));
  postIds.push(r.json.data.id);
  return r.json.data;
}

async function newCategory(name) {
  const r = await call("POST", "/api/admin/blog-categories", { auth: true, body: { name } });
  assert.equal(r.status, 201, JSON.stringify(r.json));
  catIds.push(r.json.category.id);
  return r.json.category;
}

test("admin endpoints need a session", async () => {
  assert.equal((await call("GET", "/api/admin/blogs")).status, 401);
  assert.equal((await call("POST", "/api/admin/blogs", { body: { title: "x" } })).status, 401);
  assert.equal((await call("PUT", "/api/admin/blog-enquiry-form", { body: {} })).status, 401);
});

test("drafts are hidden from visitors and visible to admins", async () => {
  const p = await newPost({ title: `API draft ${tag}`, content: "Hello draft.", category: "General" });
  assert.equal(p.isPublished, false, "new posts start as drafts");

  const anon = await call("GET", `/api/public/blogs/${p.slug}`);
  assert.equal(anon.status, 404);
  const anonPreview = await call("GET", `/api/public/blogs/${p.slug}?preview=true`);
  assert.equal(anonPreview.status, 404, "?preview=true must not leak drafts");

  const admin = await call("GET", `/api/public/blogs/${p.slug}?preview=true`, { auth: true });
  assert.equal(admin.status, 200);
  assert.equal(admin.json.data.id, p.id);
  assert.match(admin.headers.get("x-robots-tag") ?? "", /noindex/);

  const list = await call("GET", `/api/public/blogs?search=${encodeURIComponent(`API draft ${tag}`)}`);
  assert.ok(!JSON.stringify(list.json).includes(p.id), "drafts are not listed");
});

test("publish toggle, views and updated_at", async () => {
  const p = await newPost({ title: `API live ${tag}`, content: "Hello world.", category: "General" });
  const pub = await call("PATCH", `/api/admin/blogs/${p.id}/publish`, { auth: true });
  assert.equal(pub.status, 200, JSON.stringify(pub.json));
  assert.equal(pub.json.isPublished, true, "PATCH toggles a draft to published");

  const before = (await db.query("select views, updated_at from blog_posts where id = $1", [p.id])).rows[0];
  const r = await call("GET", `/api/public/blogs/${p.slug}`);
  assert.equal(r.status, 200);
  assert.equal(r.json.path, `/blog/general/${p.slug}`);
  const after = (await db.query("select views, updated_at from blog_posts where id = $1", [p.id])).rows[0];
  assert.equal(after.views, before.views + 1, "a public read counts a view");
  assert.equal(after.updated_at.getTime(), before.updated_at.getTime(), "a view does not change updated_at");

  await call("GET", `/api/public/blogs/${p.slug}?preview=true`, { auth: true });
  const afterPreview = (await db.query("select views from blog_posts where id = $1", [p.id])).rows[0];
  assert.equal(afterPreview.views, after.views, "admin previews are not counted");
});

test("duplicate slugs get a suffix; bad URLs are refused", async () => {
  const a = await newPost({ title: `Same title ${tag}`, content: "a" });
  const b = await newPost({ title: `Same title ${tag}`, content: "b" });
  assert.notEqual(a.slug, b.slug);
  assert.ok(b.slug.startsWith(a.slug));

  const bad = await call("PUT", `/api/admin/blogs/${a.id}`, { auth: true, body: { coverImage: "javascript:alert(1)" } });
  assert.equal(bad.status, 400);
  assert.match(bad.json.message, /Cover image/);
});

test("category rename carries over; delete needs moveTo (409)", async () => {
  const from = await newCategory(`From ${tag}`);
  const to = await newCategory(`To ${tag}`);
  const p = await newPost({ title: `Cat post ${tag}`, content: "x", category: from.name });

  const renamed = await call("PUT", `/api/admin/blog-categories/${from.id}`, {
    auth: true,
    body: { ...from, name: `Renamed ${tag}` },
  });
  assert.equal(renamed.status, 200, JSON.stringify(renamed.json));
  const moved = await call("GET", `/api/admin/blogs/${p.id}`, { auth: true });
  assert.equal(moved.json.data.category, `Renamed ${tag}`, "rename carries over to articles");

  const blocked = await call("DELETE", `/api/admin/blog-categories/${from.id}`, { auth: true });
  assert.equal(blocked.status, 409);
  assert.equal(blocked.json.postCount, 1);

  const ok = await call("DELETE", `/api/admin/blog-categories/${from.id}?moveTo=${to.id}`, { auth: true });
  assert.equal(ok.status, 200, JSON.stringify(ok.json));
  const after = await call("GET", `/api/admin/blogs/${p.id}`, { auth: true });
  assert.equal(after.json.data.category, to.name, "articles move to the chosen category");
});

test("public categories and form", async () => {
  const cats = await call("GET", "/api/public/blog-categories");
  assert.equal(cats.status, 200);
  assert.ok(Array.isArray(cats.json.categories ?? cats.json.data));
  const form = await call("GET", "/api/public/blog-enquiry-form");
  assert.equal(form.status, 200);
  assert.equal(typeof (form.json.form ?? form.json.data).title, "string");
});

test("lead form: validation and honeypot (no lead is saved)", async () => {
  const count = async () => Number((await db.query("select count(*) from cms_leads where type = 'blog'")).rows[0].count);
  const start = await count();

  const bad = await call("POST", "/api/public/blogs/lead", { body: { name: "", email: "nope", phone: "12" } });
  assert.equal(bad.status, 400);
  assert.deepEqual(Object.keys(bad.json.errors).sort(), ["email", "name", "phone"]);

  const bot = await call("POST", "/api/public/blogs/lead", {
    body: { name: "Bot", email: "bot@example.com", phone: "9876543210", website: "http://spam.example" },
  });
  assert.equal(bot.status, 201, "bots get a normal-looking reply");
  assert.equal(await count(), start, "the honeypot lead is not saved");
});

test("legacy and short addresses redirect", async () => {
  const p = await newPost({ title: `Redirect ${tag}`, content: "x", category: "General", isPublished: true });
  const short = await call("GET", `/blog/${p.slug}`);
  assert.equal(short.status, 308);
  assert.equal(new URL(short.headers.get("location"), BASE).pathname, `/blog/general/${p.slug}`);

  const wrongCat = await call("GET", `/blog/not-a-category/${p.slug}`);
  assert.equal(wrongCat.status, 308);
  assert.equal(new URL(wrongCat.headers.get("location"), BASE).pathname, `/blog/general/${p.slug}`);

  const old = await call("GET", "/blog");
  assert.equal(old.status, 308);
  assert.equal(new URL(old.headers.get("location"), BASE).pathname, "/blogs");
});
