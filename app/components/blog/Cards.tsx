import Link from "next/link";
import type { CategoryWithCounts } from "@/lib/blog/cms";
import type { BlogListing } from "@/lib/blog/store";
import { formatDay } from "./format";

const Placeholder = () => (
  <span className="bl-card-ph" aria-hidden>
    <svg viewBox="0 0 24 24">
      <path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export function CategoryCard({ c }: { c: CategoryWithCounts }) {
  return (
    <li className="bl-card">
      <Link href={`/blogs/${c.slug}`} className="bl-card-link">
        <span className="bl-card-img ratio-4-3">
          {c.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- category images can be any host
            <img src={c.image} alt={c.imageAlt || ""} loading="lazy" />
          ) : (
            <Placeholder />
          )}
        </span>
        <span className="bl-card-body">
          <span className="bl-card-title">{c.name}</span>
          {c.description && <span className="bl-card-text">{c.description}</span>}
          <span className="bl-card-meta">
            {c.publishedCount} article{c.publishedCount === 1 ? "" : "s"}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function PostCard({ p }: { p: BlogListing }) {
  return (
    <li className="bl-card">
      <Link href={p.path ?? "#"} className="bl-card-link">
        <span className="bl-card-img ratio-16-9">
          {p.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.coverImage} alt={p.coverImageAlt || ""} loading="lazy" />
          ) : (
            <Placeholder />
          )}
        </span>
        <span className="bl-card-body">
          {p.category && <span className="bl-card-kicker">{p.category}</span>}
          <span className="bl-card-title">{p.title}</span>
          {(p.excerpt || p.metaDescription) && <span className="bl-card-text">{p.excerpt || p.metaDescription}</span>}
          <span className="bl-card-meta">
            <time dateTime={p.publishedAt}>{formatDay(p.publishedAt)}</time> · {p.readTime}
          </span>
        </span>
      </Link>
    </li>
  );
}
