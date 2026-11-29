"use client";

import { useEffect, useRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { loadMotion } from "./loadMotion";

const ArrowIcon = () => (
  <svg aria-hidden focusable="false" viewBox="0 0 24 24" className="cta-arrow-svg">
    <path
      d="M4 12h15m0 0-6-6m6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Link styled as the site CTA: brand-gradient fill, sweep on hover, sliding
 * arrow and (on fine pointers, without reduced motion) a subtle magnetic pull
 * toward the cursor.
 */
export const MagneticButton = ({
  children,
  className,
  strength = 0.28,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; strength?: number }) => {
  const ref = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const spring = { type: "spring" as const, stiffness: 260, damping: 18, mass: 0.6 };
    let animate: Awaited<ReturnType<typeof loadMotion>>["animate"] | null = null;
    // Load motion only once the pointer actually reaches the button.
    const onEnter = () => {
      if (!animate) loadMotion().then((m) => (animate = m.animate));
    };

    const onMove = (e: PointerEvent) => {
      if (!animate) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      animate(el, { x, y }, spring);
    };
    const onLeave = () => animate?.(el, { x: 0, y: 0 }, spring);

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <a ref={ref} className={className} {...rest}>
      {children}
      <span className="cta-arrow" aria-hidden>
        <ArrowIcon />
        <ArrowIcon />
      </span>
    </a>
  );
};
