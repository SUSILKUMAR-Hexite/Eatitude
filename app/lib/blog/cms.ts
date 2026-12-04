/**
 * Blog CMS: pure helpers (no imports, no I/O), shared by the server, the admin
 * and the tests. Database code lives in ./store.ts.
 *
 * Only erasable TypeScript here: the tests run this file directly with
 * `node --experimental-strip-types`.
 */

export const BLOG_DEFAULTS = {
  brand: "Eatitude",
  author: "Chef Koushik S",
  location: "Chennai, India",
  category: "General",
  logo: "/eatitude_logo_orange_black.png",
};

export const INTEREST_OPTIONS = [
  "Restaurant Consulting",
  "Café Consulting",
  "Cloud Kitchen Consulting",
  "QSR Consulting",
  "Hospitality Consulting",
  "Food & Beverage Business Consulting",
];

export const SCHEMA_TYPES = ["Article", "BlogPosting", "HowTo", "FAQPage"] as const;
export type SchemaType = (typeof SCHEMA_TYPES)[number];

/* ---------------------------------------------------------------- types */

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  imageAlt: string;
  sortOrder: number;
  isActive: boolean;
};
export type CategoryWithCounts = Category & { postCount: number; publishedCount: number };

export type EnquiryForm = {
  enabled: boolean;
  title: string;
  subtitle: string;
  buttonText: string;
  showInterest: boolean;
  interestLabel: string;
  interestOptions: string[];
  successTitle: string;
  successMessage: string;
};

export const DEFAULT_FORM: EnquiryForm = {
  enabled: true,
  title: "Enquire Now",
  subtitle: "Tell us what you need and our team will call you back.",
  buttonText: "Send Enquiry",
  showInterest: true,
  interestLabel: "Interested in",
  interestOptions: INTEREST_OPTIONS,
  successTitle: "Thank you!",
  successMessage: "We have your enquiry. Our team will reach out to you shortly.",
};

export type Faq = { question: string; answer: string };
export type ComparisonTable = { title: string; headers: string[]; rows: string[][] };

/* ---------------------------------------------------------------- slugs */

/** lower-case, no accents, "&" → "and", non [a-z0-9] runs → "-", ≤80 chars. */
export function slugify(text: string, fallback = "category"): string {
  const s = String(text ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return s || fallback;
}

/** base, base-2, base-3 … not used by another item (other than `exceptId`). */
export function uniqueSlug(base: string, items: { id: string; slug: string }[], exceptId?: string): string {
  const taken = new Set(items.filter((i) => i.id !== exceptId).map((i) => i.slug));
  if (!taken.has(base)) return base;
  for (let n = 2; ; n++) {
    const s = `${base}-${n}`;
    if (!taken.has(s)) return s;
  }
}

const norm = (s: string) => String(s ?? "").trim().toLowerCase();

const sortCats = <T extends Category>(items: T[]) =>
  [...items].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));

/* ---------------------------------------------------------------- categories */

/**
 * Category names used by posts but missing from the stored list are appended
 * (active, no image, next sortOrder, unique slug). Comparison is trimmed and
 * case-insensitive; the stored order is kept.
 */
export function mergeCategories(
  stored: Category[],
  postCategoryNames: string[],
  newId: () => string = () => Math.random().toString(36).slice(2),
): { items: Category[]; added: Category[] } {
  const items = sortCats(stored.map((c) => ({ ...c })));
  const known = new Set(items.map((c) => norm(c.name)));
  const added: Category[] = [];
  let next = items.reduce((m, c) => Math.max(m, c.sortOrder), 0);
  for (const raw of postCategoryNames) {
    const name = String(raw ?? "").trim();
    if (!name || known.has(norm(name))) continue;
    known.add(norm(name));
    const cat: Category = {
      id: newId(),
      name,
      slug: uniqueSlug(slugify(name), items),
      description: "",
      image: "",
      imageAlt: "",
      sortOrder: ++next,
      isActive: true,
    };
    items.push(cat);
    added.push(cat);
  }
  return { items, added };
}

const okImage = (s: unknown) => (typeof s === "string" && /^(https?:\/\/|\/)/i.test(s.trim()) ? s.trim() : "");

/** Validate and normalise a category from the admin. `existing` = the one being edited. */
export function cleanCategoryInput(
  input: Record<string, unknown>,
  items: Category[],
  existing?: Category,
): { category: Category } | { error: string } {
  const name = String(input.name ?? "").trim();
  if (!name) return { error: "Enter a category name" };
  if (name.length > 60) return { error: "The name can be at most 60 characters" };
  const others = items.filter((c) => c.id !== existing?.id);
  if (others.some((c) => norm(c.name) === norm(name))) return { error: `There is already a category called "${name}"` };

  const typed = String(input.slug ?? "").trim();
  let slug: string;
  if (typed) {
    slug = slugify(typed);
    if (others.some((c) => c.slug === slug)) return { error: `The address /blogs/${slug} is already used by another category` };
  } else slug = uniqueSlug(slugify(name), others);

  const num = Number(input.sortOrder);
  const category: Category = {
    id: existing?.id ?? String(input.id ?? ""),
    name,
    slug,
    description: String(input.description ?? "").trim().slice(0, 240),
    image: okImage(input.image),
    imageAlt: String(input.imageAlt ?? "").trim().slice(0, 160),
    sortOrder: Number.isFinite(num) && input.sortOrder !== "" && input.sortOrder != null
      ? num
      : existing?.sortOrder ?? items.reduce((m, c) => Math.max(m, c.sortOrder), 0) + 1,
    isActive: typeof input.isActive === "boolean" ? input.isActive : existing?.isActive ?? true,
  };
  return { category };
}

/** Never store counts in the JSON. */
export const stripCounts = (c: Category & Partial<CategoryWithCounts>): Category => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  description: c.description ?? "",
  image: c.image ?? "",
  imageAlt: c.imageAlt ?? "",
  sortOrder: Number(c.sortOrder) || 0,
  isActive: c.isActive !== false,
});

/* ---------------------------------------------------------------- enquiry form */

const capText = (v: unknown, max: number, fallback: string, allowEmpty = false) => {
  const s = typeof v === "string" ? v.trim().slice(0, max) : "";
  return s || (allowEmpty && typeof v === "string" ? "" : fallback);
};

/** Trim and cap every field; empty → default (subtitle may be empty). */
export function cleanEnquiryForm(input: Record<string, unknown> | null | undefined): EnquiryForm {
  const i = input ?? {};
  const seen = new Set<string>();
  const options: string[] = [];
  const rawOptions = Array.isArray(i.interestOptions) ? i.interestOptions : DEFAULT_FORM.interestOptions;
  for (const o of rawOptions) {
    const s = String(o ?? "").trim().slice(0, 80);
    if (!s || seen.has(s.toLowerCase())) continue;
    seen.add(s.toLowerCase());
    options.push(s);
    if (options.length === 30) break;
  }
  return {
    enabled: typeof i.enabled === "boolean" ? i.enabled : DEFAULT_FORM.enabled,
    title: capText(i.title, 60, DEFAULT_FORM.title),
    subtitle: capText(i.subtitle, 200, DEFAULT_FORM.subtitle, true),
    buttonText: capText(i.buttonText, 40, DEFAULT_FORM.buttonText),
    showInterest: options.length > 0 && (typeof i.showInterest === "boolean" ? i.showInterest : DEFAULT_FORM.showInterest),
    interestLabel: capText(i.interestLabel, 60, DEFAULT_FORM.interestLabel),
    interestOptions: options,
    successTitle: capText(i.successTitle, 60, DEFAULT_FORM.successTitle),
    successMessage: capText(i.successMessage, 300, DEFAULT_FORM.successMessage),
  };
}

/* ---------------------------------------------------------------- paths */

/**
 * "/blog/<category slug>/<post slug>" (URI-encoded). No category →
 * "/blog/<post slug>". A category not in the map is slugified from its name.
 */
export function articlePath(post: { slug: string; category?: string | null }, slugs: Map<string, string>): string {
  const cat = String(post.category ?? "").trim();
  if (!cat) return `/blog/${encodeURIComponent(post.slug)}`;
  const catSlug = slugs.get(cat.toLowerCase()) ?? slugify(cat);
  return `/blog/${encodeURIComponent(catSlug)}/${encodeURIComponent(post.slug)}`;
}

/* ---------------------------------------------------------------- reading time */

/** Word count of Markdown/HTML content, ignoring symbols, URLs and image syntax. */
export function countWords(content: string): number {
  const text = String(content ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|~\-=]+/g, " ");
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’]*/gu) ?? []).length;
}

export const readTimeOf = (words: number) => `~${Math.max(1, Math.round(words / 200))} min read`;

/** Tags from an array or a comma string: trimmed, de-duplicated, ≤20 of ≤40 chars. */
export function cleanTags(input: unknown): string[] {
  const list = Array.isArray(input) ? input : typeof input === "string" ? input.split(",") : [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of list) {
    const s = String(t ?? "").trim().replace(/^#/, "").slice(0, 40);
    if (!s || seen.has(s.toLowerCase())) continue;
    seen.add(s.toLowerCase());
    out.push(s);
    if (out.length === 20) break;
  }
  return out;
}

/* ---------------------------------------------------------------- lead validation */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Phone without the +91 prefix: 10–13 digits once non-digits are removed. */
export const phoneDigits = (s: string) => String(s ?? "").replace(/\D/g, "");
export const phoneOk = (s: string) => {
  const d = phoneDigits(s);
  return d.length >= 10 && d.length <= 13;
};

export function validateLead(input: { name?: unknown; email?: unknown; phone?: unknown }): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!String(input.name ?? "").trim()) errors.name = "Enter your name";
  else if (String(input.name).trim().length > 100) errors.name = "The name is too long";
  if (!EMAIL_RE.test(String(input.email ?? "").trim())) errors.email = "Enter a valid email address";
  if (!phoneOk(String(input.phone ?? ""))) errors.phone = "Enter a valid phone number (10 digits)";
  return errors;
}
