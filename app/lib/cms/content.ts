import "server-only";
import { unstable_cache } from "next/cache";
import { query, one } from "./db";
import type { EditorBlock } from "@/utils/types";

/**
 * Read side of the CMS. Every getter returns the same shape the WordPress
 * GraphQL API used to return, so the site's components render unchanged.
 * Results are cached (tag "cms") and refreshed when an admin saves.
 */
export const CMS_TAG = "cms";
const cached = <A extends unknown[], R>(fn: (...a: A) => Promise<R>, key: string) =>
  unstable_cache(fn, ["cms", key], { tags: [CMS_TAG], revalidate: 300 });

const safe = async <T>(fn: () => Promise<T>, fallback: T): Promise<T> => {
  try {
    return await fn();
  } catch (e) {
    console.error("[cms]", e instanceof Error ? e.message : e);
    return fallback;
  }
};

/* ---------- pages (block content) ---------- */

export type Block = EditorBlock & { name?: string };
export type PageNode = { id: string; editorBlocks: Block[] };

export const getPage = cached(
  (uri: string) =>
    safe(async () => (await one<{ data: PageNode }>("select data from cms_content where key = $1", [`page:${uri}`]))?.data ?? null, null),
  "page",
);

/* ---------- lists (former ACF options pages) ---------- */

export const getOptions = cached(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- shape defined per list in ./lists
  (key: string) => safe(async () => (await one<{ data: any }>("select data from cms_content where key = $1", [`options:${key}`]))?.data ?? null, null),
  "options",
);

/* ---------- blog ---------- */

type PostRow = {
  id: number;
  slug: string;
  title: string;
  status: string;
  date_gmt: Date | null;
  modified_gmt: Date | null;
  excerpt: string;
  featured_image: { sourceUrl: string; altText?: string; title?: string } | null;
  seo: { title?: string; metaDesc?: string; metaKeywords?: string; readingTime?: number };
  category_ids: number[];
  blocks: Block[];
};
type CatRow = { id: number; name: string; slug: string };

const gid = (kind: string, id: number) => Buffer.from(`${kind}:${id}`).toString("base64");
/** WordPress GMT format: "2025-01-31T09:30:00" (no zone). */
const gmt = (d: Date | null) => new Date(d ?? Date.now()).toISOString().slice(0, 19);

const readingTime = (blocks: Block[]) => {
  const words = blocks
    .map((b) => String(b.attributes?.content ?? ""))
    .join(" ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const toWpPost = (p: PostRow, cats: Map<number, CatRow>) => ({
  id: gid("post", p.id),
  databaseId: p.id,
  title: p.title,
  slug: p.slug,
  status: p.status,
  dateGmt: gmt(p.date_gmt),
  modifiedGmt: gmt(p.modified_gmt ?? p.date_gmt),
  excerpt: p.excerpt,
  featuredImage: p.featured_image?.sourceUrl
    ? { node: { id: gid("media", p.id), title: p.featured_image.title ?? "", sourceUrl: p.featured_image.sourceUrl, altText: p.featured_image.altText ?? "" } }
    : undefined,
  seo: {
    title: p.seo?.title || p.title,
    metaDesc: p.seo?.metaDesc ?? "",
    metaKeywords: p.seo?.metaKeywords ?? "",
    readingTime: p.seo?.readingTime || readingTime(p.blocks ?? []),
  },
  categories: {
    edges: (p.category_ids ?? [])
      .map((id) => cats.get(id))
      .filter((c): c is CatRow => !!c)
      .map((c) => ({ node: { id: gid("term", c.id), databaseId: c.id, name: c.name, slug: c.slug } })),
  },
  editorBlocks: p.blocks ?? [],
});
export type WpPost = ReturnType<typeof toWpPost>;

const categoriesById = async () => new Map((await query<CatRow>("select id, name, slug from cms_categories")).map((c) => [c.id, c]));

/** Published posts, newest first. */
export const getPosts = cached(
  () =>
    safe(async () => {
      const [rows, cats] = await Promise.all([
        query<PostRow>("select * from cms_posts where status = 'publish' and (date_gmt is null or date_gmt <= now()) order by date_gmt desc nulls last, id desc"),
        categoriesById(),
      ]);
      return rows.map((r) => toWpPost(r, cats));
    }, [] as WpPost[]),
  "posts",
);

/** One published post by its numeric id. */
export const getPost = cached(
  (id: number) =>
    safe(async () => {
      const row = await one<PostRow>("select * from cms_posts where id = $1 and status = 'publish'", [id]);
      return row ? toWpPost(row, await categoriesById()) : null;
    }, null),
  "post",
);

/* ---------- settings ---------- */

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  return safe(async () => (await one<{ value: T }>("select value from cms_settings where key = $1", [key]))?.value ?? fallback, fallback);
}
