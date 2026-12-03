#!/usr/bin/env node
/**
 * Full WordPress backup: every page, ACF options list, blog post, category and
 * media file the site uses, saved to backups/wordpress-<date>/.
 *
 *   node scripts/wp-backup.mjs            (reads WP_GRAPHQL_URL from .env.local)
 *
 * Output:
 *   data.json   "site" = the exact data each site query receives (imported into
 *               the new database as-is, so pages render identically);
 *               "raw" = fuller WordPress data (all pages, post HTML, media list).
 *   media/      every wp-content/uploads file referenced anywhere.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const envFile = path.join(ROOT, ".env.local");
const env = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "";
const ENDPOINT = process.env.WP_GRAPHQL_URL || (env.match(/^WP_GRAPHQL_URL=(.*)$/m) || [])[1]?.trim();
if (!ENDPOINT) {
  console.error("WP_GRAPHQL_URL is not set (env or .env.local)");
  process.exit(1);
}

const gql = async (query, variables = {}) => {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data;
};

// Same fields the site's queries ask for (union of all of them).
const BLOCK_FIELDS = `
  clientId type parentClientId name renderedHtml
  ... on CoreParagraph { anchor attributes { content anchor } }
  ... on CoreGroup { anchor }
  ... on CoreHeading { anchor attributes { content level anchor } }
  ... on CoreImage { anchor attributes { alt url title } }
  ... on CoreQuote { anchor attributes { anchor } }
  ... on ContactForm7ContactFormSelector { apiVersion attributes { id hash } }
`;

const OPTIONS = {
  achievements: `acfOptionsAchievements { achievements { achievement { achievementStats achievementTitle achievementIcon fieldGroupName } } }`,
  ourProcess: `acfOptionsOurProcess { ourProcess { ourProcess { ourProcessDescription ourProcessIcon ourProcessTitle } } }`,
  ourServices: `acfOptionsOurServices { ourServices { ourService { fieldGroupName serviceDescription serviceIcon serviceTitle } } }`,
  trustedBy: `acfOptionsTrustedBy { trustedBy { trustedBy { fieldGroupName trustedByLink trustedByTitle trustedByLogo { altText title link } } } }`,
  whatWeDo: `acfOptionsWhatWeDo { whatWeDo { whatWeDo { whatWeDoDescription whatWeDoTitle } } }`,
  whoWeServe: `acfOptionsWhoWeServe { whoWeServe { whoWeServe { fieldGroupName weServeFor } } }`,
  careers: `acfOptionsCareers { careers { career { careerDescription careerIcon careerTitle } } }`,
};

const POST_FIELDS = `
  id databaseId title slug status dateGmt modifiedGmt excerpt content
  featuredImage { node { id databaseId title sourceUrl altText } }
  seo { title metaDesc metaKeywords readingTime }
  categories { edges { node { id databaseId name slug } } }
  editorBlocks { ${BLOCK_FIELDS} }
`;

const stamp = new Date().toISOString().slice(0, 10);
const OUT = path.join(ROOT, "backups", `wordpress-${stamp}`);
fs.mkdirSync(path.join(OUT, "media"), { recursive: true });

console.log("Backing up", ENDPOINT, "→", path.relative(ROOT, OUT));

const site = { pages: {}, options: {}, posts: [], categories: [] };
const raw = {};

// Pages (all of them; the site uses /, /contact and /career)
const pageList = await gql(`{ pages(first: 100) { nodes { id databaseId uri slug title status content } } }`);
raw.pages = pageList.pages.nodes;
for (const p of raw.pages) {
  const uri = p.uri.replace(/\/$/, "") || "/";
  const d = await gql(`query($uri: String!) { nodeByUri(uri: $uri) { ... on Page { id editorBlocks { ${BLOCK_FIELDS} } } } }`, { uri });
  site.pages[uri] = d.nodeByUri;
  console.log(`  page ${uri}: ${d.nodeByUri?.editorBlocks?.length ?? 0} blocks`);
}

// ACF options lists
for (const [key, q] of Object.entries(OPTIONS)) {
  const d = await gql(`{ ${q} }`);
  site.options[key] = d;
  const list = Object.values(Object.values(Object.values(d)[0] ?? {})[0] ?? {})[0];
  console.log(`  options ${key}: ${Array.isArray(list) ? list.length : 0} items`);
}

// Posts (published, drafts and private where the API allows) and categories
const posts = await gql(`{ posts(first: 500, where: { stati: [PUBLISH, DRAFT, PENDING, PRIVATE, FUTURE] }) { nodes { ${POST_FIELDS} } } }`)
  .catch(() => gql(`{ posts(first: 500) { nodes { ${POST_FIELDS} } } }`));
site.posts = posts.posts.nodes;
console.log(`  posts: ${site.posts.length}`);

const cats = await gql(`{ categories(first: 500) { nodes { id databaseId name slug description parentDatabaseId } } }`);
site.categories = cats.categories.nodes;
console.log(`  categories: ${site.categories.length}`);

const media = await gql(`{ mediaItems(first: 1000) { nodes { databaseId sourceUrl link slug altText title caption mimeType mediaDetails { width height } } } }`);
raw.media = media.mediaItems.nodes;

// Download every uploads file referenced anywhere (media library + content).
const urls = new Set(raw.media.map((m) => m.sourceUrl));
JSON.stringify(site).replace(/https?:\/\/[^"'\s)\\]+\/wp-content\/uploads\/[^"'\s)\\]+/g, (u) => (urls.add(u), u));
const files = {};
for (const url of urls) {
  const rel = decodeURIComponent(new URL(url).pathname.replace(/^.*\/wp-content\/uploads\//, ""));
  const dest = path.join(OUT, "media", rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    files[url] = rel;
  } catch (e) {
    console.warn(`  ! could not download ${url}: ${e.message}`);
  }
}
console.log(`  media files: ${Object.keys(files).length}/${urls.size}`);

fs.writeFileSync(
  path.join(OUT, "data.json"),
  JSON.stringify({ source: ENDPOINT, createdAt: new Date().toISOString(), site, raw, files }, null, 2),
);
console.log("Done:", path.relative(ROOT, path.join(OUT, "data.json")));
