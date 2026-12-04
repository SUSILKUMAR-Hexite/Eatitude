"use client";

import { useEffect, useState } from "react";

/** Height of whatever is fixed at the top (site header + preview banner). */
const topOffset = () => {
  let bottom = 0;
  document.querySelectorAll<HTMLElement>("header, .bl-preview").forEach((el) => {
    const s = getComputedStyle(el);
    if (s.position === "fixed" || s.position === "sticky") bottom = Math.max(bottom, el.getBoundingClientRect().bottom);
  });
  return bottom + 16;
};

/**
 * Sticky "In this guide" list. Highlights the last section whose heading has
 * scrolled under the fixed header; clicking scrolls with that offset and
 * updates the #hash without adding history entries.
 */
export function ArticleGuide({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (!items.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = topOffset() + 8;
      let current = items[0].id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  if (!items.length) return null;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - topOffset(), behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <nav className="bl-guide" aria-label="In this guide">
      <p className="bl-guide-h">In this guide</p>
      <ol>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={active === it.id ? "location" : undefined} onClick={(e) => go(e, it.id)}>
              {it.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
