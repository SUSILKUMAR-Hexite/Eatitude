"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadMotion } from "./loadMotion";

/**
 * Scroll-linked text fill: words go from muted to full text colour as the
 * block scrolls through the viewport. Words are wrapped server-side by
 * `splitWords` (one span per word, spaces kept as text), so the page text is
 * unchanged. Without JS / with reduced motion the text is fully filled.
 */
export const ScrollTextFill = ({
  children,
  className,
  words,
}: {
  children: ReactNode;
  className?: string;
  /** Total number of word spans inside (used by the CSS opacity ramp). */
  words: number;
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop = () => {};
    loadMotion().then(({ scroll }) => {
      if (cancelled) return;
      el.style.setProperty("--p", "0");
      stop = scroll(
        (progress: number) => el.style.setProperty("--p", progress.toFixed(4)),
        { target: el, offset: ["start 85%", "end 45%"] },
      );
    });
    return () => {
      cancelled = true;
      stop();
      el.style.removeProperty("--p");
    };
  }, []);

  return (
    <div ref={ref} className={className} data-text-fill="" style={{ "--n": words } as React.CSSProperties}>
      {children}
    </div>
  );
};
