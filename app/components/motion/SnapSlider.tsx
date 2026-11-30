"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";

const Arrow = ({ dir }: { dir: "prev" | "next" }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={clsx("h-5 w-5", dir === "prev" && "rotate-180")}>
    <path d="M4 12h15m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Horizontal card slider.
 *
 * - `pin` (desktop, motion allowed): the slider pins in the viewport and the
 *   page's vertical scroll moves the cards sideways (1px down = 1px across).
 *   When the last card is reached the page continues to the next section.
 * - Otherwise (mobile, reduced motion, no JS): a native swipe/scroll-snap track.
 *
 * Cards are server-rendered children (one <li> each). Movement uses transform
 * only; the scrollbar is hidden; prev/next buttons and a progress bar are added.
 */
export const SnapSlider = ({
  children,
  label,
  className,
  trackClassName,
  scrollClassName,
  pin = false,
}: {
  children: ReactNode;
  label: string;
  className?: string;
  trackClassName?: string;
  /** Extra classes for the track viewport (e.g. a negative margin to bleed off-screen). */
  scrollClassName?: string;
  pin?: boolean;
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const distanceRef = useRef(0);
  const [pinMatches, setPinMatches] = useState(false);
  const [distance, setDistance] = useState(0);
  // Only pin when the cards overflow; a track that already fits needs no scroll space.
  const pinned = pinMatches && distance > 0;
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const setProgress = useCallback((progress: number, visibleRatio: number) => {
    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${Math.min(1, visibleRatio + (1 - visibleRatio) * progress)})`;
    }
    setAtStart(progress <= 0.001);
    setAtEnd(progress >= 0.999);
  }, []);

  // Decide between pinned and native mode.
  useEffect(() => {
    if (!pin) return;
    const mq = window.matchMedia(PIN_QUERY);
    const apply = () => setPinMatches(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [pin]);

  // Measure how far the track must travel.
  useEffect(() => {
    const viewport = viewportRef.current;
    const list = listRef.current;
    if (!viewport || !list) return;
    const measure = () => {
      // scrollWidth of a non-scrolling flex list excludes its end padding; add it back.
      const padEnd = parseFloat(getComputedStyle(list).paddingRight) || 0;
      const d = Math.max(0, list.scrollWidth + padEnd - viewport.clientWidth);
      distanceRef.current = d;
      setDistance(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    ro.observe(viewport);
    return () => ro.disconnect();
  }, []);

  // Pinned mode: vertical scroll drives the horizontal transform.
  useEffect(() => {
    const outer = outerRef.current;
    const list = listRef.current;
    const viewport = viewportRef.current;
    if (!pinned || !outer || !list || !viewport) {
      if (list) list.style.transform = "";
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const d = distanceRef.current;
      const travelled = -outer.getBoundingClientRect().top;
      const progress = d > 0 ? Math.min(Math.max(travelled / d, 0), 1) : 1;
      list.style.transform = `translate3d(${-progress * d}px, 0, 0)`;
      setProgress(progress, viewport.clientWidth / Math.max(list.scrollWidth, 1));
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
      cancelAnimationFrame(frame);
      list.style.transform = "";
    };
  }, [pinned, distance, setProgress]);

  // Native mode: follow the track's own scroll position.
  useEffect(() => {
    const viewport = viewportRef.current;
    const list = listRef.current;
    if (pinned || !viewport || !list) return;
    const update = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      setProgress(max > 0 ? viewport.scrollLeft / max : 1, viewport.clientWidth / Math.max(viewport.scrollWidth, 1));
    };
    update();
    viewport.addEventListener("scroll", update, { passive: true });
    return () => viewport.removeEventListener("scroll", update);
  }, [pinned, distance, setProgress]);

  const go = (dir: 1 | -1) => {
    const list = listRef.current;
    const viewport = viewportRef.current;
    if (!list || !viewport) return;
    const slide = list.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const step = slide ? slide.offsetWidth + gap : viewport.clientWidth * 0.8;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (pinned) window.scrollBy({ top: dir * step, behavior });
    else viewport.scrollBy({ left: dir * step, behavior });
  };

  const buttonClass =
    "grid h-12 w-12 place-items-center rounded-full border border-line-strong text-text transition-[border-color,color,opacity] duration-200 hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-30";

  return (
    <div
      ref={outerRef}
      className={clsx("relative", className)}
      // Extra height = horizontal distance, so 1px of scroll moves the cards 1px.
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={clsx(pinned && "sticky top-0 flex h-[100svh] flex-col justify-center")}>
        <div className="mb-8 flex items-center gap-6">
          <div className="h-px flex-1 overflow-hidden bg-line">
            <span
              ref={barRef}
              className="block h-full w-full origin-left bg-brand"
              style={{ transform: "scaleX(0.3)" }}
            />
          </div>
          <div className="flex gap-2">
            <button type="button" className={buttonClass} onClick={() => go(-1)} disabled={atStart} aria-label="Previous">
              <Arrow dir="prev" />
            </button>
            <button type="button" className={buttonClass} onClick={() => go(1)} disabled={atEnd} aria-label="Next">
              <Arrow dir="next" />
            </button>
          </div>
        </div>
        <div
          ref={viewportRef}
          className={clsx(
            "pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            pinned ? "overflow-visible" : "snap-x snap-mandatory overflow-x-auto",
            scrollClassName,
          )}
          tabIndex={pinned ? undefined : 0}
          role="region"
          aria-label={label}
        >
          <ul ref={listRef} className={clsx("flex gap-4", pinned && "will-change-transform", trackClassName)}>
            {children}
          </ul>
        </div>
      </div>
    </div>
  );
};
