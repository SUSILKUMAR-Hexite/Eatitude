#!/usr/bin/env node
/**
 * Move the imported WordPress blog (cms_posts / cms_categories) into the blog
 * CMS (blog_posts + the "blog_categories" setting). Post bodies are converted
 * from WordPress blocks to Markdown. Old addresses (/blog/<id>/<slug>) keep
 * working through `legacy_id`.
 *
 *   node scripts/blog-migrate.mjs            add posts/categories not migrated yet
 *   node scripts/blog-migrate.mjs --force    also overwrite posts migrated before
 *
 * Needs DATABASE_URL (.env.local is read). Safe to re-run.
 */
import crypto from "node:crypto";
import { connect } from "./lib/db.mjs";

const force = process.argv.includes("--force");
const SITE_URL = (process.env.SITE_URL || "https://eatitude.com").replace(/\/$/, "");

/* ---------- WordPress HTML → Markdown ---------- */

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#039": "'", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…", ndash: "–", mdash: "—" };
const decode = (s) =>
  s.replace(/&(#\d+|#x[\da-f]+|[a-z]+\d*);/gi, (m, e) => {
    const k = e.toLowerCase();
    if (k[0] === "#") return String.fromCodePoint(k[1] === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10));
    return ENTITIES[k] ?? m;
  });

/** Inline HTML (strong, em, mark, a, br) → Markdown on one line. */
function inlineMd(html) {
  let s = String(html ?? "");
  s = s.replace(/<br\s*\/?>/gi, " ");
  s = s.replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, t) => `[${t.trim()}](${decode(href)})`);
  s = s.replace(/<(strong|b|mark)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _t, t) => (t.trim() ? `**${t.trim()}**` : ""));
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, _t, t) => (t.trim() ? `*${t.trim()}*` : ""));
  s = s.replace(/<[^>]+>/g, "");
  s = decode(s).replace(/\s+/g, " ").trim();
  // "**x** **y**" written back to back by the editor
  return s.replace(/\*\*\s*\*\*/g, " ");
}

function blocksToMarkdown(blocks) {
  const byId = new Map(blocks.map((b) => [b.clientId, b]));
  const inQuote = (b) => {
    for (let p = b; p; p = byId.get(p.parentClientId)) if (p.name === "core/quote") return true;
    return false;
  };
  const out = [];
  let quote = [];
  const flushQuote = () => {
    if (!quote.length) return;
    out.push(quote.map((l) => `> ${l}`).join("\n>\n"));
    quote = [];
  };
  for (const b of blocks) {
    const a = b.attributes ?? {};
    const q = inQuote(b);
    if (!q) flushQuote();
    if (b.name === "core/heading") {
      const level = Math.min(4, Math.max(2, Number(a.level) || 2));
      const t = inlineMd(a.content);
      if (t) out.push(`${"#".repeat(level)} ${t.replace(/\*\*/g, "")}`);
    } else if (b.name === "core/paragraph") {
      const t = inlineMd(a.content);
      if (!t) continue;
      if (q) quote.push(t.replace(/^-\s*/, "— "));
      else out.push(t);
    } else if (b.name === "core/image" && a.url) {
      out.push(`![${inlineMd(a.alt || a.caption || "")}](${a.url})`);
    } else if (b.name === "core/list") {
      const items = String(a.values ?? a.content ?? "").match(/<li[^>]*>([\s\S]*?)<\/li>/gi) ?? [];
      const ordered = !!a.ordered;
      if (items.length) out.push(items.map((li, i) => `${ordered ? `${i + 1}.` : "-"} ${inlineMd(li)}`).join("\n"));
    }
  }
  flushQuote();
  return out.join("\n\n").trim() + "\n";
}

const countWords = (md) =>
  (md.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#>*_`|~\-=]+/g, " ").match(/[\p{L}\p{N}][\p{L}\p{N}'’]*/gu) ?? []).length;

const slugify = (t) =>
  String(t).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "category";

/* ---------- run ---------- */

const db = await connect();

// Categories: WordPress list → blog_categories (merge by name, keep what is there).
const wpCats = (await db.query("select id, name, slug, description from cms_categories order by id")).rows;
const stored = (await db.query("select value from cms_settings where key = 'blog_categories'")).rows[0]?.value?.items ?? [];
const items = [...stored];
const known = new Set(items.map((c) => c.name.trim().toLowerCase()));
let next = items.reduce((m, c) => Math.max(m, Number(c.sortOrder) || 0), 0);
for (const c of wpCats) {
  if (known.has(c.name.trim().toLowerCase())) continue;
  known.add(c.name.trim().toLowerCase());
  let slug = c.slug || slugify(c.name);
  while (items.some((x) => x.slug === slug)) slug += "-2";
  const description = c.description === "Your blog category" ? "" : c.description ?? "";
  items.push({ id: crypto.randomUUID(), name: c.name, slug, description, image: "", imageAlt: "", sortOrder: ++next, isActive: true });
}
await db.query(
  "insert into cms_settings (key, value) values ('blog_categories', $1) on conflict (key) do update set value = excluded.value",
  [JSON.stringify({ items })],
);
console.log(`categories: ${items.length} (${items.length - stored.length} added)`);

// Posts
const catName = new Map(wpCats.map((c) => [c.id, c.name]));
const posts = (await db.query("select * from cms_posts order by id")).rows;
let added = 0;
let updated = 0;
for (const p of posts) {
  const existing = (await db.query("select id from blog_posts where legacy_id = $1", [p.id])).rows[0];
  if (existing && !force) continue;
  const content = blocksToMarkdown(p.blocks ?? []);
  const words = countWords(content);
  const seo = p.seo ?? {};
  const cover = p.featured_image?.sourceUrl ?? null;
  const category = (p.category_ids ?? []).map((id) => catName.get(id)).find(Boolean) ?? "General";
  const tags = String(seo.metaKeywords ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 20);
  const values = {
    title: decode(p.title),
    meta_title: seo.title || null,
    meta_description: seo.metaDesc || null,
    canonical_url: null,
    og_image: cover,
    category,
    tags,
    cover_image: cover,
    cover_image_alt: p.featured_image?.altText || decode(p.title),
    published_at: p.date_gmt ?? new Date(),
    updated_at: p.modified_gmt ?? p.date_gmt ?? new Date(),
    read_time: `~${Math.max(1, Math.round(words / 200))} min read`,
    word_count: words,
    is_published: p.status === "publish",
    excerpt: p.excerpt ? decode(p.excerpt.replace(/<[^>]+>/g, "")).trim() || seo.metaDesc || null : seo.metaDesc || null,
    content,
  };
  const cols = Object.keys(values);
  if (existing) {
    await db.query(
      `update blog_posts set ${cols.map((c, i) => `${c} = $${i + 2}`).join(", ")} where id = $1`,
      [existing.id, ...cols.map((c) => values[c])],
    );
    updated++;
  } else {
    let slug = p.slug;
    while ((await db.query("select 1 from blog_posts where slug = $1", [slug])).rowCount) slug += "-2";
    await db.query(
      `insert into blog_posts (legacy_id, slug, ${cols.join(", ")}) values ($1, $2, ${cols.map((_, i) => `$${i + 3}`).join(", ")})`,
      [p.id, slug, ...cols.map((c) => values[c])],
    );
    added++;
  }
  console.log(`  post ${p.id} → ${category} / ${p.slug} (${words} words)`);
}
console.log(`posts: ${added} added, ${updated} updated, ${posts.length - added - updated} skipped (already migrated)`);
console.log(`Old addresses like ${SITE_URL}/blog/<id>/<slug> redirect to the new ones.`);
await db.end();
