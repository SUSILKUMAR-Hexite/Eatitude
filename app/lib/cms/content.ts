import "server-only";
import { unstable_cache } from "next/cache";
import { one } from "./db";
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

/* The blog lives in app/lib/blog (blog_posts table). The imported WordPress
   posts in cms_posts are only read by scripts/blog-migrate.mjs. */

/* ---------- settings ---------- */

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  return safe(async () => (await one<{ value: T }>("select value from cms_settings where key = $1", [key]))?.value ?? fallback, fallback);
}
