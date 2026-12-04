#!/usr/bin/env node
/**
 * Import a WordPress backup (scripts/wp-backup.mjs) into the CMS database.
 *
 *   node scripts/cms-import.mjs backups/wordpress-2026-12-03 [--force]
 *
 * Needs DATABASE_URL (and the S3_* variables to put images on S3; without
 * them images go to .data/uploads). Reads .env.local when present.
 *
 * Safe to re-run: content, posts and categories are upserted. Without --force it
 * refuses to overwrite content an admin has edited since the last import.
 */
import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
for (const f of [".env.local", ".env"]) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) continue;
  for (const m of fs.readFileSync(p, "utf8").matchAll(/^([A-Z0-9_]+)=(.*)$/gm)) process.env[m[1]] ??= m[2].trim();
}

const dir = process.argv[2];
const force = process.argv.includes("--force");
if (!dir || !fs.existsSync(path.join(dir, "data.json"))) {
  console.error("Usage: node scripts/cms-import.mjs <backup folder> [--force]");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const backup = JSON.parse(fs.readFileSync(path.join(dir, "data.json"), "utf8"));
const url = process.env.DATABASE_URL;
function dbConfig(url) {
  const local = /\/\/([^@/]*@)?(localhost|127\.0\.0\.1)(:|\/|$)/.test(url) || /sslmode=disable/.test(url);
  const connectionString = url.replace(/([?&])sslmode=[^&]*&?/, "$1").replace(/[?&]$/, "");
  if (local) return { connectionString };
  const ca = process.env.DATABASE_CA_FILE;
  return { connectionString, ssl: ca ? { ca: fs.readFileSync(ca, "utf8"), rejectUnauthorized: true } : { rejectUnauthorized: false } };
}
const db = new pg.Client(dbConfig(url));
await db.connect();

// Same schema as app/lib/cms/db.ts (single source of truth).
const dbTs = fs.readFileSync(path.join(ROOT, "app/lib/cms/db.ts"), "utf8");
await db.query("begin");
await db.query("select pg_advisory_xact_lock(724119001)"); // same lock as app/lib/cms/db.ts
await db.query(dbTs.match(/export const SCHEMA = `([\s\S]*?)`;/)[1]);
await db.query("commit");

/* ---------- media → S3 or .data/uploads ---------- */
const BUCKET = process.env.S3_BUCKET || "";
const REGION = process.env.S3_REGION || "ap-south-1";
const s3 = BUCKET
  ? new S3Client({
      region: REGION,
      endpoint: process.env.S3_ENDPOINT || undefined,
      forcePathStyle: !!process.env.S3_ENDPOINT,
      credentials: process.env.S3_ACCESS_KEY_ID ? { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY } : undefined,
    })
  : null;
const publicUrl = (key) =>
  BUCKET ? `${(process.env.S3_PUBLIC_URL || `https://${BUCKET}.s3.${REGION}.amazonaws.com`).replace(/\/$/, "")}/${key}` : `/media/${key.replace(/^public\//, "")}`;
const MIME = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml", pdf: "application/pdf" };

const mediaMeta = new Map((backup.raw?.media ?? []).map((m) => [m.sourceUrl, m]));
const urlMap = {};
for (const [oldUrl, rel] of Object.entries(backup.files ?? {})) {
  const key = `public/wp/${rel.replace(/\\/g, "/")}`;
  const body = fs.readFileSync(path.join(dir, "media", rel));
  const mime = MIME[rel.split(".").pop().toLowerCase()] ?? "application/octet-stream";
  if (s3) {
    await s3.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: body, ContentType: mime, CacheControl: "public, max-age=31536000, immutable" }));
  } else {
    const dest = path.join(ROOT, ".data", "uploads", key);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, body);
  }
  const newUrl = publicUrl(key);
  urlMap[oldUrl] = newUrl;
  const meta = mediaMeta.get(oldUrl) ?? {};
  await db.query(
    `insert into cms_media (key, url, alt, title, mime, size) values ($1,$2,$3,$4,$5,$6)
     on conflict (key) do update set url = excluded.url`,
    [key, newUrl, meta.altText ?? "", meta.title ?? path.basename(rel), mime, body.length],
  );
}
console.log(`media: ${Object.keys(urlMap).length} files → ${BUCKET ? `s3://${BUCKET}` : ".data/uploads"}`);

// A media item's attachment page (".../anjapar/") redirects to its file: point it at the new file too.
for (const m of backup.raw?.media ?? []) {
  if (m.link && urlMap[m.sourceUrl] && !urlMap[m.link]) urlMap[m.link] = urlMap[m.sourceUrl];
}
// Point every old WordPress upload URL at its new home (longest first so no URL is a prefix of another).
const oldUrls = Object.keys(urlMap).sort((a, b) => b.length - a.length);
const rewrite = (value) => {
  let s = JSON.stringify(value);
  for (const u of oldUrls) s = s.split(u).join(urlMap[u]).split(JSON.stringify(u).slice(1, -1)).join(urlMap[u]);
  return JSON.parse(s);
};
// WordPress-only fields the site never reads.
const cleanBlocks = (blocks = []) => blocks.map(({ renderedHtml, ...b }) => b); // eslint-disable-line no-unused-vars

/* ---------- content (pages + lists) ---------- */
const upsertContent = async (key, data) => {
  const existing = (await db.query("select updated_by from cms_content where key = $1", [key])).rows[0];
  if (existing?.updated_by && !force) {
    console.log(`  skip ${key} (edited in admin; use --force to overwrite)`);
    return;
  }
  await db.query(
    `insert into cms_content (key, data, updated_at, updated_by) values ($1, $2, now(), null)
     on conflict (key) do update set data = excluded.data, updated_at = now(), updated_by = null`,
    [key, JSON.stringify(rewrite(data))],
  );
  console.log(`  ${key}`);
};

for (const [uri, node] of Object.entries(backup.site.pages)) {
  if (!node) continue;
  await upsertContent(`page:${uri}`, { id: node.id, editorBlocks: cleanBlocks(node.editorBlocks) });
}
for (const [key, data] of Object.entries(backup.site.options)) {
  if (key === "careers") {
    // New field: Internal (Eatitude) or External (restaurant). Existing roles are restaurant roles.
    const list = data?.acfOptionsCareers?.careers?.career ?? [];
    for (const c of list) c.careerType ??= "external";
    // Starter Eatitude (internal) roles, shown on /career until an admin edits them.
    if (!list.some((c) => c.careerType === "internal")) {
      list.push(
        ...[
          ["F&B Business Consultant", "Shape restaurant concepts from feasibility to launch."],
          ["Operations Consultant", "Build the systems and SOPs that keep kitchens profitable."],
          ["Culinary R&D Chef", "Develop menus and recipes for brands across India."],
          ["Business Development Executive", "Bring new restaurant partners to Eatitude."],
          ["Digital Marketing Executive", "Grow food brands online, from launch campaigns to reviews."],
          ["HR & Recruitment Executive", "Find and place the right talent for our restaurant partners."],
        ].map(([careerTitle, careerDescription]) => ({ careerTitle, careerDescription, careerIcon: "", careerType: "internal" })),
      );
    }
  }
  await upsertContent(`options:${key}`, data);
}

/* ---------- categories + posts (ids kept so /blog/<id>/<slug> URLs stay the same) ---------- */
for (const c of backup.site.categories) {
  await db.query(
    `insert into cms_categories (id, name, slug, description) values ($1,$2,$3,$4)
     on conflict (id) do update set name = excluded.name, slug = excluded.slug, description = excluded.description`,
    [c.databaseId, c.name, c.slug, c.description ?? ""],
  );
}
await db.query("select setval(pg_get_serial_sequence('cms_categories','id'), greatest((select coalesce(max(id),0) from cms_categories), 1))");

const toDate = (g) => (g ? new Date(g + "Z") : null);
for (const p of backup.site.posts) {
  const post = rewrite(p);
  const fi = post.featuredImage?.node;
  await db.query(
    `insert into cms_posts (id, slug, title, status, date_gmt, modified_gmt, excerpt, featured_image, seo, category_ids, blocks)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     on conflict (id) do update set slug = excluded.slug, title = excluded.title, status = excluded.status, date_gmt = excluded.date_gmt,
       modified_gmt = excluded.modified_gmt, excerpt = excluded.excerpt, featured_image = excluded.featured_image, seo = excluded.seo,
       category_ids = excluded.category_ids, blocks = excluded.blocks`,
    [
      post.databaseId,
      post.slug,
      post.title,
      String(post.status || "publish").toLowerCase(),
      toDate(post.dateGmt),
      toDate(post.modifiedGmt),
      (post.excerpt || "").replace(/<[^>]+>/g, "").trim(),
      fi?.sourceUrl ? JSON.stringify({ sourceUrl: fi.sourceUrl, altText: fi.altText ?? "", title: fi.title ?? "" }) : null,
      JSON.stringify({ title: post.seo?.title ?? "", metaDesc: post.seo?.metaDesc ?? "", metaKeywords: post.seo?.metaKeywords ?? "" }),
      (post.categories?.edges ?? []).map((e) => e.node.databaseId),
      JSON.stringify(cleanBlocks(post.editorBlocks)),
    ],
  );
  console.log(`  post ${post.databaseId} ${post.slug}`);
}
await db.query("select setval(pg_get_serial_sequence('cms_posts','id'), greatest((select coalesce(max(id),0) from cms_posts), 1))");

/* ---------- default settings ---------- */
await db.query(
  `insert into cms_settings (key, value) values ('notifyEmails', '[]'::jsonb) on conflict (key) do nothing`,
);

await db.end();
console.log("Import finished.");
