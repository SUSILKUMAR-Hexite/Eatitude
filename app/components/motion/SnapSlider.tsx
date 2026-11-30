"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";

const Arrow = ({ dir }: { dir: "prev" | "next" }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={clsx("h-5 w-5", dir === "prev" && "rotate-180")}>
    <path d="M4 12h15m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Horizontal scroll-snap slider. The cards are server-rendered children
 * (each direct child of the track is one slide); this only adds prev/next
 * buttons, a progress bar and keyboard focus. Without JS it is a plain
 * swipeable scroll track. The progress bar uses transform only.
 */
export const SnapSlider = ({
  children,
  label,
  className,
  trackClassName,
  scrollClassName,
}: {
  children: ReactNode;
  label: string;
  className?: string;
  trackClassName?: string;
  /** Extra classes for the scroll container (e.g. a negative margin to bleed off-screen). */
  scrollClassName?: string;
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const progress = max > 0 ? track.scrollLeft / max : 1;
    if (barRef.current) {
      const visible = track.clientWidth / track.scrollWidth;
      barRef.current.style.transform = `scaleX(${Math.min(1, visible + (1 - visible) * progress)})`;
    }
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const list = listRef.current;
    const slide = list?.firstElementChild as HTMLElement | null;
    const gap = list ? parseFloat(getComputedStyle(list).columnGap) || 0 : 0;
    const step = slide ? slide.offsetWidth + gap : track.clientWidth * 0.8;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };

  const buttonClass =
    "grid h-12 w-12 place-items-center rounded-full border border-line-strong text-text transition-[border-color,color,opacity] duration-200 hover:border-brand hover:text-brand disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className={className}>
      <div className="mb-8 flex items-center gap-6">
        <div className="h-px flex-1 overflow-hidden bg-line">
          <span ref={barRef} className="block h-full w-full origin-left bg-brand transition-transform duration-300" style={{ transform: "scaleX(0.3)" }} />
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
        ref={trackRef}
        className={clsx("snap-slider snap-x snap-mandatory overflow-x-auto pb-6", scrollClassName)}
        tabIndex={0}
        role="region"
        aria-label={label}
      >
        <ul ref={listRef} className={clsx("flex gap-4", trackClassName)}>
          {children}
        </ul>
      </div>
    </div>
  );
};
