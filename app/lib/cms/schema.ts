/**
 * What the admin can edit, shared by the admin UI (client) and the save
 * actions (server). No server-only imports here.
 */

export type FieldType = "text" | "textarea" | "richline" | "number" | "svg" | "image" | "url" | "select";
export type Field = {
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
};
export type ListDef = {
  key: string;
  label: string;
  description: string;
  /** Where the items array sits inside the stored data, e.g. ["acfOptionsCareers", "careers", "career"]. */
  path: [string, string, string];
  fields: Field[];
  /** Field shown as each item's title in the list. */
  titleField: string;
  /** Constant values every item carries (kept for compatibility). */
  defaults?: Record<string, unknown>;
  /** Where the list appears on the site. */
  usedOn: string;
};

export const LISTS: ListDef[] = [
  {
    key: "ourServices",
    label: "Our Services",
    description: "The service cards in the home page slider (the M's).",
    path: ["acfOptionsOurServices", "ourServices", "ourService"],
    titleField: "serviceTitle",
    defaults: { fieldGroupName: "our_service" },
    usedOn: "Home",
    fields: [
      { name: "serviceTitle", label: "Title", type: "text", required: true },
      { name: "serviceDescription", label: "Description", type: "textarea" },
      { name: "serviceIcon", label: "Icon (SVG)", type: "svg" },
    ],
  },
  {
    key: "achievements",
    label: "Achievements",
    description: "Numbers in the Achievements section (e.g. 350 Brands).",
    path: ["acfOptionsAchievements", "achievements", "achievement"],
    titleField: "achievementTitle",
    defaults: { fieldGroupName: "achievement" },
    usedOn: "Home",
    fields: [
      { name: "achievementTitle", label: "Label", type: "text", required: true },
      { name: "achievementStats", label: "Number", type: "number", required: true },
      { name: "achievementIcon", label: "Icon (SVG)", type: "svg" },
    ],
  },
  {
    key: "ourProcess",
    label: "Our Process",
    description: "The stacked process steps.",
    path: ["acfOptionsOurProcess", "ourProcess", "ourProcess"],
    titleField: "ourProcessTitle",
    usedOn: "Home",
    fields: [
      { name: "ourProcessTitle", label: "Title", type: "text", required: true },
      { name: "ourProcessDescription", label: "Description", type: "textarea" },
      { name: "ourProcessIcon", label: "Icon (SVG)", type: "svg" },
    ],
  },
  {
    key: "whatWeDo",
    label: "What We Do",
    description: "The What We Do cards.",
    path: ["acfOptionsWhatWeDo", "whatWeDo", "whatWeDo"],
    titleField: "whatWeDoTitle",
    usedOn: "Home",
    fields: [
      { name: "whatWeDoTitle", label: "Title", type: "text", required: true },
      { name: "whatWeDoDescription", label: "Description", type: "textarea" },
    ],
  },
  {
    key: "whoWeServe",
    label: "Who We Serve",
    description: "Business types listed in Who We Serve and the page outro.",
    path: ["acfOptionsWhoWeServe", "whoWeServe", "whoWeServe"],
    titleField: "weServeFor",
    defaults: { fieldGroupName: "who_we_serve" },
    usedOn: "Home and page outros",
    fields: [{ name: "weServeFor", label: "Business type", type: "text", required: true }],
  },
  {
    key: "trustedBy",
    label: "Trusted By (client logos)",
    description: "Client logos in the Trusted By strip.",
    path: ["acfOptionsTrustedBy", "trustedBy", "trustedBy"],
    titleField: "trustedByTitle",
    defaults: { fieldGroupName: "trusted_by" },
    usedOn: "Home",
    fields: [
      { name: "trustedByTitle", label: "Client name", type: "text", required: true },
      { name: "trustedByLogo", label: "Logo", type: "image", required: true },
      { name: "trustedByLink", label: "Link (optional)", type: "url", help: "Opens when the logo is clicked." },
    ],
  },
  {
    key: "careers",
    label: "Careers (job roles)",
    description: "Job openings. Internal = jobs at Eatitude; External = jobs at partner restaurants.",
    path: ["acfOptionsCareers", "careers", "career"],
    titleField: "careerTitle",
    usedOn: "Careers page (both) and Home (external only)",
    fields: [
      { name: "careerTitle", label: "Role title", type: "richline", required: true, help: "Use Shift+Enter for a line break." },
      { name: "careerDescription", label: "Short description", type: "text" },
      {
        name: "careerType",
        label: "Job type",
        type: "select",
        required: true,
        options: [
          { value: "internal", label: "Internal: work at Eatitude" },
          { value: "external", label: "External: partner restaurants" },
        ],
      },
      { name: "careerIcon", label: "Icon (SVG, optional)", type: "svg" },
    ],
  },
];
export const listByKey = (key: string) => LISTS.find((l) => l.key === key);

/** Pages whose text is stored in the CMS (the rest of the site is code). */
export const PAGES = [
  { uri: "/", slug: "home", label: "Home", path: "/" },
  { uri: "/contact", slug: "contact", label: "Contact", path: "/contact" },
  { uri: "/career", slug: "career", label: "Careers", path: "/career" },
] as const;
export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug);

/** Readable names for page sections (group anchors). */
export const SECTION_NAMES: Record<string, string> = {
  heroSection: "Hero",
  ourStorySection: "Our Story",
  achievementsSection: "Achievements",
  ourServicesSection: "Our Services",
  ourProcessSection: "Our Process",
  whatWeDoSection: "What We Do",
  whoWeServeSection: "Who We Serve",
  resultSection: "8th M statement",
  careersSection: "Careers",
  contactUsSection: "Contact Us",
};
/** Which list feeds the items of a block that is rendered from a list. */
export const LIST_BLOCKS: Record<string, string> = {
  AcfAchievementsListsSection: "achievements",
  AcfCareersSection: "careers",
  AcfOurProcessSection: "ourProcess",
  AcfOurServicesSection: "ourServices",
  AcfWhatWeDoSection: "whatWeDo",
  AcfWhoWeServeSection: "whoWeServe",
};

/* ---------- HTML cleaning (inline text only) ---------- */

const ALLOWED: Record<string, string[]> = {
  strong: [],
  b: [],
  em: [],
  i: [],
  u: [],
  mark: ["class", "style"],
  span: ["class"],
  br: [],
  a: ["href", "target", "rel"],
};

const escAttr = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Keeps only simple inline formatting (bold, highlight, links, line breaks); removes everything else. */
export function sanitizeInline(html: string): string {
  return String(html ?? "")
    .replace(/<(script|style|iframe|object|embed|template)[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?([a-zA-Z0-9]+)((?:\s+[^\s=>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>/g, (tag, name: string, attrs: string) => {
      const n = name.toLowerCase();
      if (!(n in ALLOWED)) return "";
      if (tag.startsWith("</")) return n === "br" ? "" : `</${n}>`;
      const kept: string[] = [];
      for (const m of attrs.matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
        const a = m[1].toLowerCase();
        const v = m[2] ?? m[3] ?? m[4] ?? "";
        if (!ALLOWED[n].includes(a)) continue;
        if (a === "href" && !/^(https?:|mailto:|tel:|\/|#)/i.test(v.trim())) continue;
        if (a === "style" && /url\(|expression|javascript:/i.test(v)) continue;
        kept.push(`${a}="${escAttr(v)}"`);
      }
      return n === "br" ? "<br>" : `<${n}${kept.length ? " " + kept.join(" ") : ""}>`;
    })
    .trim();
}

/** SVG icons: only the drawing, no scripts, event handlers or external links. */
export function sanitizeSvg(svg: string): string {
  const s = String(svg ?? "").trim();
  if (!s) return "";
  if (!/^<svg[\s>]/i.test(s)) return "";
  return s
    .replace(/<(script|foreignObject|iframe)[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|foreignObject|iframe)[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|xlink:href)\s*=\s*("|')\s*(javascript:|data:text\/html)[^"']*\2/gi, "");
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);

/* ---------- blog post sections <-> blocks ---------- */

export type PostSection =
  | { kind: "text"; heading: string; level: number; paragraphs: string[] }
  | { kind: "quote"; text: string; author: string }
  | { kind: "image"; url: string; alt: string }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- untouched imported blocks
  | { kind: "raw"; blocks: any[] };

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- stored block JSON
type B = any;

/** Turns a post's stored blocks into editable sections (unknown blocks are kept as-is). */
export function blocksToSections(blocks: B[]): PostSection[] {
  const kids = (id: string) => blocks.filter((b) => b.parentClientId === id);
  const tops = blocks.filter((b) => !b.parentClientId || !blocks.some((p) => p.clientId === b.parentClientId && p !== b));
  const out: PostSection[] = [];
  const subtree = (b: B): B[] => [b, ...kids(b.clientId).flatMap(subtree)];
  for (const b of tops) {
    if (b.type === "CoreGroup" && b.anchor === "blogTextsGroup") {
      const ch = kids(b.clientId);
      const h = ch.find((c) => c.type === "CoreHeading");
      out.push({
        kind: "text",
        heading: h?.attributes?.content ?? "",
        level: h?.attributes?.level ?? 2,
        paragraphs: ch.filter((c) => c.type === "CoreParagraph").map((c) => c.attributes?.content ?? ""),
      });
    } else if (b.type === "CoreQuote") {
      const all = subtree(b);
      out.push({
        kind: "quote",
        text: all.find((c) => c.anchor === "quoteText")?.attributes?.content ?? "",
        author: all.find((c) => c.anchor === "quoteAuthor")?.attributes?.content ?? "",
      });
    } else if (b.type === "CoreGroup" && b.anchor === "blogImageGroup") {
      const img = kids(b.clientId).find((c) => c.type === "CoreImage");
      out.push({ kind: "image", url: img?.attributes?.url ?? "", alt: img?.attributes?.alt ?? "" });
    } else if (b.type === "CoreParagraph" && !String(b.attributes?.content ?? "").trim()) {
      // empty trailing paragraph from WordPress: drop
    } else {
      out.push({ kind: "raw", blocks: subtree(b) });
    }
  }
  return out;
}

/** Builds the stored blocks (same structure WordPress produced) from editor sections. */
export function sectionsToBlocks(sections: PostSection[], newId: () => string): B[] {
  const blocks: B[] = [];
  const add = (b: B) => (blocks.push(b), b.clientId);
  for (const s of sections) {
    if (s.kind === "text") {
      const g = add({ clientId: newId(), type: "CoreGroup", name: "core/group", parentClientId: null, anchor: "blogTextsGroup" });
      if (s.heading.trim())
        add({ clientId: newId(), type: "CoreHeading", name: "core/heading", parentClientId: g, anchor: null, attributes: { content: sanitizeInline(s.heading), level: s.level || 2, anchor: null } });
      for (const p of s.paragraphs.filter((p) => p.trim()))
        add({ clientId: newId(), type: "CoreParagraph", name: "core/paragraph", parentClientId: g, anchor: null, attributes: { content: sanitizeInline(p), anchor: null } });
    } else if (s.kind === "quote") {
      const q = add({ clientId: newId(), type: "CoreQuote", name: "core/quote", parentClientId: null, anchor: "blogBlockQuote", attributes: { anchor: "blogBlockQuote" } });
      const g = add({ clientId: newId(), type: "CoreGroup", name: "core/group", parentClientId: q, anchor: "quotesGroup" });
      add({ clientId: newId(), type: "CoreParagraph", name: "core/paragraph", parentClientId: g, anchor: "quoteText", attributes: { content: sanitizeInline(s.text), anchor: "quoteText" } });
      if (s.author.trim())
        add({ clientId: newId(), type: "CoreParagraph", name: "core/paragraph", parentClientId: g, anchor: "quoteAuthor", attributes: { content: sanitizeInline(s.author), anchor: "quoteAuthor" } });
    } else if (s.kind === "image") {
      if (!s.url) continue;
      const g = add({ clientId: newId(), type: "CoreGroup", name: "core/group", parentClientId: null, anchor: "blogImageGroup" });
      add({ clientId: newId(), type: "CoreImage", name: "core/image", parentClientId: g, anchor: null, attributes: { url: s.url, alt: s.alt, title: "" } });
    } else {
      blocks.push(...s.blocks);
    }
  }
  return blocks;
}
