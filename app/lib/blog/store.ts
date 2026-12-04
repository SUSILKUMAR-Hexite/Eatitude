import "server-only";
import { randomUUID } from "node:crypto";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { one, query, tx } from "@/lib/cms/db";
import { CMS_TAG } from "@/lib/cms/content";
import { SITE_URL } from "@/utils/site";
import {
  BLOG_DEFAULTS,
  SCHEMA_TYPES,
  articlePath,
  cleanCategoryInput,
  cleanEnquiryForm,
  cleanTags,
  countWords,
  mergeCategories,
  readTimeOf,
  slugify,
  stripCounts,
  type Category,
  type CategoryWithCounts,
  type ComparisonTable,
  type EnquiryForm,
  type Faq,
  type SchemaType,
} from "./cms";

/**
 * Blog storage: posts in `blog_posts`, categories and the Enquiry form as JSON
 * in `cms_settings` ("blog_categories", "blog_enquiry_form").
 *
 * Posts store their category by NAME. Names used by posts but missing from
 * the list are added automatically; renaming a category renames it on its
 * posts; a category with posts can only be deleted by moving them.
 */

export type BlogPost = {
  id: string;
  legacyId: number | null;
  title: string;
  slug: string;
  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  ogImage: string | null;
  category: string;
  tags: string[];
  authorName: string;
  authorTitle: string | null;
  authorAvatar: string | null;
  authorUrl: string | null;
  coverImage: string | null;
  coverImageAlt: string | null;
  publishedAt: string;
  updatedAt: string;
  createdAt: string;
  readTime: string;
  wordCount: number;
  isPublished: boolean;
  isFeatured: boolean;
  excerpt: string | null;
  content: string;
  faqs: Faq[] | null;
  comparisonTables: ComparisonTable[] | null;
  ctaTitle: string | null;
  ctaDescription: string | null;
  ctaButtonText: string | null;
  ctaButtonUrl: string | null;
  showSidebarForm: boolean;
  location: string | null;
  publisherName: string | null;
  schemaType: SchemaType;
  views: number;
};
export type BlogListing = Omit<BlogPost, "content" | "faqs" | "comparisonTables"> & { path?: string };

/* ---------------------------------------------------------------- columns */

// camelCase field → column, with the kind of value it takes from the admin.
const COLUMNS = {
  title: ["title", "text"],
  slug: ["slug", "text"],
  metaTitle: ["meta_title", "opt"],
  metaDescription: ["meta_description", "opt"],
  canonicalUrl: ["canonical_url", "opt"],
  ogImage: ["og_image", "opt"],
  category: ["category", "text"],
  tags: ["tags", "tags"],
  authorName: ["author_name", "text"],
  authorTitle: ["author_title", "opt"],
  authorAvatar: ["author_avatar", "opt"],
  authorUrl: ["author_url", "opt"],
  coverImage: ["cover_image", "opt"],
  coverImageAlt: ["cover_image_alt", "opt"],
  publishedAt: ["published_at", "date"],
  readTime: ["read_time", "text"],
  wordCount: ["word_count", "int"],
  isPublished: ["is_published", "bool"],
  isFeatured: ["is_featured", "bool"],
  excerpt: ["excerpt", "opt"],
  content: ["content", "text"],
  faqs: ["faqs", "json"],
  comparisonTables: ["comparison_tables", "json"],
  ctaTitle: ["cta_title", "opt"],
  ctaDescription: ["cta_description", "opt"],
  ctaButtonText: ["cta_button_text", "opt"],
  ctaButtonUrl: ["cta_button_url", "opt"],
  showSidebarForm: ["show_sidebar_form", "bool"],
  location: ["location", "opt"],
  publisherName: ["publisher_name", "opt"],
  schemaType: ["schema_type", "schema"],
} as const;
type Field = keyof typeof COLUMNS;

const LISTING_COLS = `id, legacy_id, title, slug, meta_title, meta_description, canonical_url, og_image, category, tags,
  author_name, author_title, author_avatar, author_url, cover_image, cover_image_alt, published_at, updated_at, created_at,
  read_time, word_count, is_published, is_featured, excerpt, show_sidebar_form, location, publisher_name, schema_type, views`;

type Row = Record<string, unknown>;
const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : v ? new Date(String(v)).toISOString() : "");

function toPost(r: Row): BlogPost {
  return {
    id: String(r.id),
    legacyId: (r.legacy_id as number) ?? null,
    title: String(r.title),
    slug: String(r.slug),
    metaTitle: (r.meta_title as string) ?? null,
    metaDescription: (r.meta_description as string) ?? null,
    canonicalUrl: (r.canonical_url as string) ?? null,
    ogImage: (r.og_image as string) ?? null,
    category: String(r.category ?? ""),
    tags: (r.tags as string[]) ?? [],
    authorName: String(r.author_name ?? BLOG_DEFAULTS.author),
    authorTitle: (r.author_title as string) ?? null,
    authorAvatar: (r.author_avatar as string) ?? null,
    authorUrl: (r.author_url as string) ?? null,
    coverImage: (r.cover_image as string) ?? null,
    coverImageAlt: (r.cover_image_alt as string) ?? null,
    publishedAt: iso(r.published_at),
    updatedAt: iso(r.updated_at),
    createdAt: iso(r.created_at),
    readTime: String(r.read_time ?? ""),
    wordCount: Number(r.word_count ?? 0),
    isPublished: !!r.is_published,
    isFeatured: !!r.is_featured,
    excerpt: (r.excerpt as string) ?? null,
    content: String(r.content ?? ""),
    faqs: (r.faqs as Faq[]) ?? null,
    comparisonTables: (r.comparison_tables as ComparisonTable[]) ?? null,
    ctaTitle: (r.cta_title as string) ?? null,
    ctaDescription: (r.cta_description as string) ?? null,
    ctaButtonText: (r.cta_button_text as string) ?? null,
    ctaButtonUrl: (r.cta_button_url as string) ?? null,
    showSidebarForm: r.show_sidebar_form !== false,
    location: (r.location as string) ?? null,
    publisherName: (r.publisher_name as string) ?? null,
    schemaType: (SCHEMA_TYPES as readonly string[]).includes(String(r.schema_type)) ? (r.schema_type as SchemaType) : "Article",
    views: Number(r.views ?? 0),
  };
}
const toListing = (r: Row): BlogListing => {
  const { content: _c, faqs: _f, comparisonTables: _t, ...rest } = toPost(r);
  void _c; void _f; void _t;
  return rest;
};

/* ---------------------------------------------------------------- input cleaning */

export class BlogError extends Error {
  constructor(message: string, public status = 400, public extra: Record<string, unknown> = {}) {
    super(message);
  }
}

const cleanFaqs = (v: unknown): Faq[] | null => {
  if (!Array.isArray(v)) return null;
  const out = v
    .map((f) => ({ question: String(f?.question ?? "").trim().slice(0, 300), answer: String(f?.answer ?? "").trim().slice(0, 5000) }))
    .filter((f) => f.question && f.answer)
    .slice(0, 50);
  return out.length ? out : null;
};
const cleanTables = (v: unknown): ComparisonTable[] | null => {
  if (!Array.isArray(v)) return null;
  const out = v
    .map((t) => {
      const headers = (Array.isArray(t?.headers) ? t.headers : []).map((h: unknown) => String(h ?? "").slice(0, 120)).slice(0, 10);
      const rows = (Array.isArray(t?.rows) ? t.rows : [])
        .map((r: unknown) => (Array.isArray(r) ? r : []).map((c) => String(c ?? "").slice(0, 500)).slice(0, headers.length))
        .slice(0, 100)
        .map((r: string[]) => [...r, ...Array(Math.max(0, headers.length - r.length)).fill("")]);
      return { title: String(t?.title ?? "").trim().slice(0, 160), headers, rows };
    })
    .filter((t) => t.headers.length > 0)
    .slice(0, 10);
  return out.length ? out : null;
};

const URL_LABELS: Record<string, string> = {
  canonicalUrl: "Canonical URL",
  ogImage: "Social share image",
  authorAvatar: "Author photo",
  authorUrl: "Author link",
  coverImage: "Cover image",
  ctaButtonUrl: "Button link",
};
/** Empty → null. Anything but http(s), a site path, mailto:, tel: or # is refused. */
const safeUrl = (v: unknown, key: string) => {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return null;
  if (/^(https?:\/\/|\/(?!\/)|mailto:|tel:|#)/i.test(s)) return s.slice(0, 1000);
  throw new BlogError(`${URL_LABELS[key] ?? key}: use a link starting with https:// or /`, 400, { field: key });
};
const URL_FIELDS = new Set<Field>(["canonicalUrl", "ogImage", "authorAvatar", "authorUrl", "coverImage", "ctaButtonUrl"]);

/** The fields present in `body`, cleaned, as column → value. */
function cleanFields(body: Record<string, unknown>): Partial<Record<Field, unknown>> {
  const out: Partial<Record<Field, unknown>> = {};
  for (const key of Object.keys(COLUMNS) as Field[]) {
    if (!(key in body)) continue;
    const v = body[key];
    const kind = COLUMNS[key][1];
    if (URL_FIELDS.has(key)) out[key] = safeUrl(v, key);
    else if (kind === "text") out[key] = String(v ?? "").trim();
    else if (kind === "opt") out[key] = typeof v === "string" && v.trim() ? v.trim().slice(0, 2000) : null;
    else if (kind === "bool") out[key] = !!v;
    else if (kind === "int") out[key] = Math.max(0, Math.round(Number(v) || 0));
    else if (kind === "tags") out[key] = cleanTags(v);
    else if (kind === "schema") out[key] = (SCHEMA_TYPES as readonly string[]).includes(String(v)) ? v : "Article";
    else if (kind === "date") {
      // "2027-01-15T10:00" without a zone is India time (the admin's clock).
      const s = String(v ?? "").trim();
      const d = s ? new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? s : `${s.length === 16 ? s + ":00" : s}+05:30`) : new Date();
      if (Number.isNaN(d.getTime())) throw new BlogError("Enter a valid publish date");
      out[key] = d.toISOString();
    } else if (key === "faqs") out[key] = cleanFaqs(v);
    else if (key === "comparisonTables") out[key] = cleanTables(v);
  }
  if ("title" in out && !out.title) throw new BlogError("Enter a title");
  if ("category" in out) out.category = String(out.category || BLOG_DEFAULTS.category).slice(0, 60);
  if ("title" in out) out.title = String(out.title).slice(0, 300);
  return out;
}

async function freeSlug(base: string, exceptId?: string): Promise<string> {
  const taken = await one("select 1 from blog_posts where slug = $1 and id <> $2", [base, exceptId ?? ""]);
  if (!taken) return base;
  for (let i = 0; i < 20; i++) {
    const s = `${base.slice(0, 74)}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    if (!(await one("select 1 from blog_posts where slug = $1", [s]))) return s;
  }
  return `${base.slice(0, 60)}-${randomUUID().slice(0, 8)}`;
}

const setReadTime = (f: Partial<Record<Field, unknown>>, content: string, body: Record<string, unknown>) => {
  const words = countWords(content);
  f.wordCount = words;
  const custom = typeof body.customReadTime === "string" ? body.customReadTime.trim().slice(0, 30) : "";
  f.readTime = custom || readTimeOf(words);
};

/* ---------------------------------------------------------------- posts: admin */

export async function createPost(body: Record<string, unknown>): Promise<BlogPost> {
  const f = cleanFields(body);
  if (!f.title) throw new BlogError("Enter a title");
  f.slug = await freeSlug(slugify(String(f.slug || f.title), "post"));
  const content = String(f.content ?? "");
  f.content = content;
  setReadTime(f, content, body);
  f.metaTitle ??= f.title;
  f.metaDescription ??= f.excerpt ?? null;
  f.canonicalUrl ??= `${SITE_URL}/blog/${f.slug}`;
  f.ogImage ??= f.coverImage ?? null;
  f.coverImageAlt ??= f.coverImage ? f.title : null;
  f.category ||= BLOG_DEFAULTS.category;
  const keys = Object.keys(f) as Field[];
  const row = await one(
    `insert into blog_posts (${keys.map((k) => COLUMNS[k][0]).join(", ")}) values (${keys.map((k, i) => `$${i + 1}${COLUMNS[k][1] === "json" ? "::jsonb" : ""}`).join(", ")}) returning *`,
    keys.map((k) => (COLUMNS[k][1] === "json" ? (f[k] == null ? null : JSON.stringify(f[k])) : f[k])),
  );
  await ensureCategory(String(f.category));
  return toPost(row!);
}

/** Partial update: only fields present in the body change. */
export async function updatePost(id: string, body: Record<string, unknown>): Promise<BlogPost | null> {
  const current = await getPostById(id);
  if (!current) return null;
  const f = cleanFields(body);
  if ("slug" in f) {
    const s = slugify(String(f.slug || current.title), "post");
    f.slug = s === current.slug ? s : await freeSlug(s, id);
  }
  if ("content" in f || "customReadTime" in body) setReadTime(f, String(f.content ?? current.content), body);
  const keys = Object.keys(f) as Field[];
  const sets = keys.map((k, i) => `${COLUMNS[k][0]} = $${i + 2}${COLUMNS[k][1] === "json" ? "::jsonb" : ""}`);
  const row = await one(
    `update blog_posts set ${[...sets, "updated_at = now()"].join(", ")} where id = $1 returning *`,
    [id, ...keys.map((k) => (COLUMNS[k][1] === "json" ? (f[k] == null ? null : JSON.stringify(f[k])) : f[k]))],
  );
  if (row && "category" in f) await ensureCategory(String(f.category));
  return row ? toPost(row) : null;
}

export async function deletePost(id: string) {
  return (await query("delete from blog_posts where id = $1 returning id", [id])).length > 0;
}

export async function togglePublish(id: string): Promise<boolean | null> {
  const r = await one<{ is_published: boolean }>(
    "update blog_posts set is_published = not is_published, updated_at = now() where id = $1 returning is_published",
    [id],
  );
  return r ? r.is_published : null;
}

export async function getPostById(id: string): Promise<BlogPost | null> {
  const r = await one("select * from blog_posts where id = $1", [id]);
  return r ? toPost(r) : null;
}

export async function adminPosts(opts: { search?: string; category?: string; status?: string }) {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts.search?.trim()) {
    params.push(`%${opts.search.trim()}%`);
    where.push(`(title ilike $${params.length} or slug ilike $${params.length} or coalesce(excerpt,'') ilike $${params.length})`);
  }
  if (opts.category?.trim()) {
    params.push(opts.category.trim());
    where.push(`lower(category) = lower($${params.length})`);
  }
  if (opts.status === "published") where.push("is_published");
  if (opts.status === "draft") where.push("not is_published");
  const rows = await query(`select ${LISTING_COLS} from blog_posts ${where.length ? "where " + where.join(" and ") : ""} order by updated_at desc limit 1000`, params);
  const s = await one<{ total: string; published: string; drafts: string; views: string }>(
    "select count(*) total, count(*) filter (where is_published) published, count(*) filter (where not is_published) drafts, coalesce(sum(views),0) views from blog_posts",
  );
  const slugs = await categorySlugs();
  return {
    data: rows.map((r) => {
      const p = toListing(r);
      return { ...p, path: articlePath(p, slugs) };
    }),
    stats: { total: Number(s?.total ?? 0), published: Number(s?.published ?? 0), drafts: Number(s?.drafts ?? 0), totalViews: Number(s?.views ?? 0) },
  };
}

/* ---------------------------------------------------------------- posts: public */

const LIVE = "is_published and published_at <= now()";

export async function publicPosts(opts: { category?: string; tag?: string; search?: string; featured?: string; page?: number; limit?: number; max?: number }) {
  const limit = Math.min(opts.max ?? 100, Math.max(1, Math.round(Number(opts.limit) || 20)));
  const page = Math.max(1, Math.round(Number(opts.page) || 1));
  const where = [LIVE];
  const params: unknown[] = [];
  if (opts.category?.trim()) {
    params.push(opts.category.trim());
    where.push(`lower(category) = lower($${params.length})`);
  }
  if (opts.tag?.trim()) {
    params.push(opts.tag.trim().toLowerCase());
    where.push(`$${params.length} = any (select lower(t) from unnest(tags) t)`);
  }
  if (opts.search?.trim()) {
    params.push(`%${opts.search.trim()}%`, opts.search.trim().toLowerCase());
    const a = params.length - 1;
    where.push(
      `(title ilike $${a} or coalesce(excerpt,'') ilike $${a} or coalesce(meta_description,'') ilike $${a} or $${a + 1} = any (select lower(t) from unnest(tags) t))`,
    );
  }
  if (opts.featured === "true") where.push("is_featured");
  const w = where.join(" and ");
  const total = Number((await one<{ n: string }>(`select count(*) n from blog_posts where ${w}`, params))?.n ?? 0);
  const rows = await query(
    `select ${LISTING_COLS} from blog_posts where ${w} order by published_at desc limit ${limit} offset ${(page - 1) * limit}`,
    params,
  );
  const slugs = await categorySlugs();
  return {
    data: rows.map((r) => {
      const p = toListing(r);
      return { ...p, path: articlePath(p, slugs) };
    }),
    pagination: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
  };
}

/** A post by slug. Drafts (and scheduled posts) only when `includeDraft`. */
export async function postBySlug(slug: string, includeDraft = false): Promise<BlogPost | null> {
  const r = await one(`select * from blog_posts where slug = $1 ${includeDraft ? "" : `and ${LIVE}`}`, [slug]);
  return r ? toPost(r) : null;
}
export async function postByLegacyId(id: number): Promise<BlogPost | null> {
  const r = await one(`select * from blog_posts where legacy_id = $1`, [id]);
  return r ? toPost(r) : null;
}

/** ≤4: same category first (newest), then the newest others. */
export async function relatedPosts(post: Pick<BlogPost, "id" | "category">): Promise<BlogListing[]> {
  const rows = await query(
    `select ${LISTING_COLS} from blog_posts where ${LIVE} and id <> $1
     order by (lower(category) = lower($2)) desc, published_at desc limit 4`,
    [post.id, post.category],
  );
  const slugs = await categorySlugs();
  return rows.map((r) => {
    const p = toListing(r);
    return { ...p, path: articlePath(p, slugs) };
  });
}

/** +1 view without touching updated_at ("Last updated"). */
export async function addView(id: string) {
  await query(`update blog_posts set views = views + 1 where id = $1 and ${LIVE}`, [id]);
}

/* ---------------------------------------------------------------- categories */

const CATS_KEY = "blog_categories";
const FORM_KEY = "blog_enquiry_form";

async function storedCategories(): Promise<Category[]> {
  const r = await one<{ value: { items?: Category[] } }>("select value from cms_settings where key = $1", [CATS_KEY]);
  return (r?.value?.items ?? []).map(stripCounts);
}
async function writeCategories(items: Category[]) {
  const clean = items.map(stripCounts).sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
  await query(
    "insert into cms_settings (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value",
    [CATS_KEY, JSON.stringify({ items: clean })],
  );
}

/** Stored list + names used by posts, each with post counts. */
export async function syncCategories({ persist = true } = {}): Promise<CategoryWithCounts[]> {
  const counts = await query<{ name: string; total: string; published: string }>(
    `select min(trim(category)) as name, count(*) total, count(*) filter (where ${LIVE}) published
     from blog_posts where trim(category) <> '' group by lower(trim(category))`,
  );
  const stored = await storedCategories();
  const { items, added } = mergeCategories(stored, counts.map((c) => c.name), () => randomUUID());
  if (persist && added.length) await writeCategories(items);
  const byName = new Map(counts.map((c) => [c.name.toLowerCase(), c]));
  return items.map((c) => {
    const n = byName.get(c.name.toLowerCase());
    return { ...c, postCount: Number(n?.total ?? 0), publishedCount: Number(n?.published ?? 0) };
  });
}

export async function publicCategories(): Promise<CategoryWithCounts[]> {
  return (await syncCategories({ persist: false })).filter((c) => c.isActive && c.publishedCount > 0);
}

/** lower-cased name → slug, for every category (incl. ones only used by posts). */
export async function categorySlugs(): Promise<Map<string, string>> {
  const cats = await syncCategories({ persist: false });
  return new Map(cats.map((c) => [c.name.toLowerCase(), c.slug]));
}

export async function ensureCategory(name: string) {
  const n = name.trim();
  if (!n) return;
  const stored = await storedCategories();
  const { items, added } = mergeCategories(stored, [n], () => randomUUID());
  if (added.length) await writeCategories(items);
}

export async function createCategory(input: Record<string, unknown>): Promise<Category> {
  const items = await syncCategories();
  const r = cleanCategoryInput({ ...input, id: randomUUID() }, items);
  if ("error" in r) throw new BlogError(r.error);
  await writeCategories([...items, r.category]);
  return r.category;
}

export async function updateCategory(id: string, input: Record<string, unknown>): Promise<Category | null> {
  const items = await syncCategories();
  const existing = items.find((c) => c.id === id);
  if (!existing) return null;
  const r = cleanCategoryInput({ ...existing, ...input }, items, existing);
  if ("error" in r) throw new BlogError(r.error);
  await tx(async (c) => {
    if (r.category.name !== existing.name)
      await c.query("update blog_posts set category = $1 where lower(trim(category)) = lower(trim($2))", [r.category.name, existing.name]);
  });
  await writeCategories(items.map((c) => (c.id === id ? r.category : c)));
  return r.category;
}

/** 409 with postCount when it still has posts and no `moveTo`. */
export async function deleteCategory(id: string, moveTo?: string | null): Promise<boolean> {
  const items = await syncCategories();
  const cat = items.find((c) => c.id === id);
  if (!cat) return false;
  if (cat.postCount > 0) {
    const target = moveTo ? items.find((c) => c.id === moveTo && c.id !== id) : undefined;
    if (!target)
      throw new BlogError(`"${cat.name}" has ${cat.postCount} article${cat.postCount === 1 ? "" : "s"}. Choose a category to move them to first.`, 409, {
        postCount: cat.postCount,
      });
    await query("update blog_posts set category = $1 where lower(trim(category)) = lower(trim($2))", [target.name, cat.name]);
  }
  await writeCategories(items.filter((c) => c.id !== id));
  return true;
}

export async function reorderCategories(ids: string[]) {
  const items = await syncCategories();
  const pos = new Map(ids.map((id, i) => [id, i + 1]));
  await writeCategories(items.map((c) => ({ ...c, sortOrder: pos.get(c.id) ?? ids.length + c.sortOrder })));
}

/* ---------------------------------------------------------------- enquiry form */

export async function readEnquiryForm(): Promise<EnquiryForm> {
  const r = await one<{ value: Record<string, unknown> }>("select value from cms_settings where key = $1", [FORM_KEY]);
  return cleanEnquiryForm(r?.value ?? null);
}
export async function saveEnquiryForm(input: Record<string, unknown>): Promise<EnquiryForm> {
  const form = cleanEnquiryForm(input);
  await query(
    "insert into cms_settings (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value",
    [FORM_KEY, JSON.stringify(form)],
  );
  return form;
}

/* ---------------------------------------------------------------- cache */

/** Call after any blog write so the website shows it straight away. */
export function publishBlog() {
  revalidateTag(CMS_TAG, { expire: 0 });
  revalidatePath("/", "layout");
}

const cached = <A extends unknown[], R>(key: string, fn: (...a: A) => Promise<R>) =>
  unstable_cache(fn, ["blog", key], { tags: [CMS_TAG], revalidate: 300 });

export const cachedCategories = cached("categories", publicCategories);
export const cachedForm = cached("form", readEnquiryForm);
export const cachedSlugs = cached("slugs", async () => [...(await categorySlugs()).entries()]);
export const cachedPost = cached("post", (slug: string) => postBySlug(slug));
export const cachedRelated = cached("related", (id: string, category: string) => relatedPosts({ id, category }));
export const cachedCategoryPosts = cached("category-posts", async (name: string) => (await publicPosts({ category: name, limit: 200, max: 200 })).data);
export const cachedAllPosts = cached("all-posts", async () => {
  const rows = await query(`select ${LISTING_COLS} from blog_posts where ${LIVE} order by published_at desc limit 5000`);
  const slugs = await categorySlugs();
  return rows.map((r) => {
    const p = toListing(r);
    return { ...p, path: articlePath(p, slugs) };
  });
});
