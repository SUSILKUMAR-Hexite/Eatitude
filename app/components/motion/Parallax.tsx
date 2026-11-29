"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadMotion } from "./loadMotion";

/**
 * Moves its content vertically as its parent scrolls through the viewport
 * (scroll-linked, transform only). Disabled for reduced motion.
 */
export const Parallax = ({
  children,
  className,
  distance = 48,
}: {
  children: ReactNode;
  className?: string;
  /** Pixels travelled in each direction. */
  distance?: number;
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup = () => {};
    loadMotion().then(({ animate, scroll }) => {
      if (cancelled) return;
      const animation = animate(
        el,
        { transform: [`translateY(${-distance}px) scale(1.08)`, `translateY(${distance}px) scale(1.08)`] },
        { ease: "linear" },
      );
      const stop = scroll(animation, {
        target: el.parentElement ?? el,
        offset: ["start end", "end start"],
      });
      cleanup = () => {
        stop();
        animation.stop();
        el.style.transform = "";
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [distance]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
