"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadMotion } from "./loadMotion";

/**
 * Stacking cards. Desktop: each card (`[data-card]`) is sticky and the next
 * one slides up over it while the covered card scales down and dims.
 * Mobile: a vertical stepper whose progress line (`[data-progress]`) fills
 * as you scroll. Static (no transforms) with reduced motion or without JS.
 */
export const StackCards = ({ children, className }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLOListElement | null>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    let cleanup: VoidFunction[] = [];

    const reset = () => {
      cleanup.forEach((fn) => fn());
      cleanup = [];
    };

    const setup = () => {
      reset();
      const cards = [...list.querySelectorAll<HTMLElement>("[data-card]")];

      if (desktop.matches) {
        const inners = cards.map((card) => card.querySelector<HTMLElement>("[data-card-inner]"));
        const stop = scroll(() => {
          const vh = window.innerHeight;
          // Read all positions first, then write.
          const progress = cards.map((card, i) => {
            const next = cards[i + 1];
            if (!next) return 0;
            const stickyTop = parseFloat(getComputedStyle(next).top) || 0;
            const top = next.getBoundingClientRect().top;
            return Math.min(Math.max((vh - top) / Math.max(vh - stickyTop, 1), 0), 1);
          });
          progress.forEach((p, i) => {
            const inner = inners[i];
            if (!inner) return;
            inner.style.transform = `scale(${1 - p * 0.07})`;
            inner.style.filter = `brightness(${1 - p * 0.45})`;
          });
        });
        cleanup.push(stop, () =>
          inners.forEach((inner) => {
            if (inner) {
              inner.style.transform = "";
              inner.style.filter = "";
            }
          }),
        );
      } else {
        const line = list.parentElement?.querySelector<HTMLElement>("[data-progress]");
        if (!line) return;
        const animation = animate(line, { transform: ["scaleY(0)", "scaleY(1)"] }, { ease: "linear" });
        const stop = scroll(animation, { target: list, offset: ["start 75%", "end 55%"] });
        cleanup.push(stop, () => {
          animation.stop();
          line.style.transform = "";
        });
      }
    };

    let cancelled = false;
    let animate: Awaited<ReturnType<typeof loadMotion>>["animate"];
    let scroll: Awaited<ReturnType<typeof loadMotion>>["scroll"];
    loadMotion().then((m) => {
      if (cancelled) return;
      animate = m.animate;
      scroll = m.scroll;
      setup();
      desktop.addEventListener("change", setup);
    });
    return () => {
      cancelled = true;
      desktop.removeEventListener("change", setup);
      reset();
    };
  }, []);

  return (
    <div className="relative">
      {/* Mobile stepper rail */}
      <span aria-hidden className="absolute bottom-6 left-[1.125rem] top-6 w-px bg-line lg:hidden">
        <span data-progress="" className="stepper-progress block h-full w-full bg-brand" />
      </span>
      <ol ref={ref} className={className}>
        {children}
      </ol>
    </div>
  );
};
