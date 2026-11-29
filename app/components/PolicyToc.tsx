"use client";

import { useEffect, useState } from "react";

type TocItem = { id: string; label: string };

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Sticky table of contents for long policy pages (desktop). Built on mount
 * from the headings marked `data-toc` inside `#policy-article`. Link labels
 * are drawn with CSS (`content: attr(data-label)`, plus aria-label), so the
 * page text is not duplicated. Highlights the section in view.
 */
export const PolicyToc = () => {
  const [items, setItems] = useState<TocItem[]>([]);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const headings = [...document.querySelectorAll<HTMLElement>("#policy-article [data-toc]")];
    const list = headings.map((heading) => {
      const label = heading.textContent?.trim() ?? "";
      if (!heading.id) heading.id = slug(label);
      return { id: heading.id, label };
    });
    // Built from the DOM after mount by design (the TOC is a progressive enhancement).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(list);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  if (!items.length) return null;

  return (
    <nav aria-label="On this page" className="sticky top-32 hidden lg:block">
      <span aria-hidden className="mb-5 block h-px w-10 bg-brand" />
      <ul className="flex flex-col">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="toc-link"
              data-label={item.label}
              aria-label={item.label}
              aria-current={current === item.id ? "true" : undefined}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};
