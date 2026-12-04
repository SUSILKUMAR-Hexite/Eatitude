import { absoluteUrl, SITE_URL } from "@/utils/site";
import { BLOG_DEFAULTS, type Faq } from "./cms";
import { stripMarkdown, type Article, type Block } from "./sections";
import type { BlogPost } from "./store";

/** Absolute URL for an image; data: URIs and malformed URLs give undefined. */
export function absImage(src?: string | null): string | undefined {
  const s = (src ?? "").trim();
  if (!s || /^data:/i.test(s)) return undefined;
  try {
    return new URL(s, SITE_URL + "/").toString();
  } catch {
    return undefined;
  }
}

/** The stored canonical, unless it is just the automatic short address. */
export function canonicalFor(post: Pick<BlogPost, "canonicalUrl" | "slug">, path: string): string {
  const c = (post.canonicalUrl ?? "").trim();
  const auto = [`${SITE_URL}/blog/${post.slug}`, `/blog/${post.slug}`];
  if (c && !auto.includes(c.replace(/\/$/, ""))) return c;
  return absoluteUrl(path);
}

/** Plain text of parsed blocks (tables, images, rules and code skipped). */
export function blocksText(blocks: Block[]): string {
  return blocks
    .map((b) => {
      switch (b.t) {
        case "p":
        case "quote":
        case "h3":
        case "h4":
          return stripMarkdown(b.text);
        case "ul":
        case "ol":
          return b.items.map((i) => stripMarkdown(i)).join(". ");
        default:
          return "";
      }
    })
    .filter(Boolean)
    .join("\n\n");
}

export function articleJsonLd(post: BlogPost, path: string, article: Article, faqs: Faq[]) {
  const url = absoluteUrl(path);
  const out: Record<string, unknown>[] = [];
  const description = post.metaDescription || post.excerpt || undefined;
  const image = absImage(post.ogImage || post.coverImage);
  const author = {
    "@type": "Person",
    name: post.authorName || BLOG_DEFAULTS.author,
    ...(post.authorUrl ? { url: absImage(post.authorUrl) ?? post.authorUrl } : {}),
  };
  const publisher = {
    "@type": "Organization",
    name: post.publisherName || BLOG_DEFAULTS.brand,
    logo: { "@type": "ImageObject", url: absoluteUrl(BLOG_DEFAULTS.logo) },
  };

  let type: string = post.schemaType;
  if (type === "FAQPage" && !faqs.length) type = "Article";

  if (type === "HowTo") {
    out.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: post.title,
      ...(description ? { description } : {}),
      ...(image ? { image } : {}),
      step: article.sections.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: stripMarkdown(s.title),
        text: blocksText(s.blocks).slice(0, 500),
        url: `${url}#${s.id}`,
      })),
    });
  } else if (type !== "FAQPage") {
    out.push({
      "@context": "https://schema.org",
      "@type": type === "BlogPosting" ? "BlogPosting" : "Article",
      headline: (post.metaTitle || post.title).slice(0, 110),
      ...(description ? { description } : {}),
      ...(image ? { image } : {}),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      author,
      publisher,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
      ...(post.category ? { articleSection: post.category } : {}),
      ...(post.wordCount ? { wordCount: post.wordCount } : {}),
    });
  }

  if (faqs.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: stripMarkdown(f.question),
        acceptedAnswer: { "@type": "Answer", text: stripMarkdown(f.answer) },
      })),
    });
  }
  return out;
}
