"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { loadMotion } from "./loadMotion";

const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Card deck.
 *
 * Desktop (motion allowed): the steps sit stacked like a pile of cards, the
 * ones underneath peeking out (offset, scaled, dimmed). The section pins and,
 * as you scroll, the top card flies up and away to reveal the next. After the
 * last card the page continues. A step counter + progress bar sit beside it.
 *
 * Mobile / reduced motion / no JS: a vertical stepper whose progress line
 * (`[data-progress]`) fills as you scroll.
 *
 * Each child must be an <li data-card> containing one [data-card-inner].
 */
export const StackCards = ({ children, className }: { children: ReactNode; className?: string }) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const [pinned, setPinned] = useState(false);
  const total = Children.count(children);

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const apply = () => setPinned(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Desktop deck: scroll position → which card is on top.
  useEffect(() => {
    const outer = outerRef.current;
    const list = listRef.current;
    if (!pinned || !outer || !list) return;
    const cards = [...list.querySelectorAll<HTMLElement>(":scope > [data-card]")];
    const n = cards.length;
    let frame = 0;

    const update = () => {
      frame = 0;
      const span = outer.offsetHeight - window.innerHeight;
      const travelled = -outer.getBoundingClientRect().top;
      const progress = span > 0 ? Math.min(Math.max(travelled / span, 0), 1) : 0;
      const pos = progress * (n - 1); // continuous index of the top card

      cards.forEach((card, i) => {
        const d = i - pos;
        let transform: string;
        let opacity = 1;
        let filter = "none";
        if (d < 0) {
          // Already shown: fly up and away.
          const t = Math.min(-d, 1);
          transform = `translate3d(0, ${-t * 120}%, 0) rotate(${-t * 6}deg)`;
          // Stay solid while it still covers the next card, then fade out.
          opacity = t < 0.65 ? 1 : 1 - (t - 0.65) / 0.35;
        } else {
          // In the pile: offset down, smaller and darker the deeper it sits.
          const depth = Math.min(d, 3);
          transform = `translate3d(0, ${depth * 22}px, 0) scale(${1 - depth * 0.05})`;
          filter = `brightness(${1 - depth * 0.22})`;
          opacity = d > 3 ? 0 : 1;
        }
        card.style.transform = transform;
        card.style.opacity = String(opacity);
        card.style.filter = filter;
        card.style.zIndex = String(n - i);
      });

      if (counterRef.current) counterRef.current.dataset.current = String(Math.round(pos) + 1).padStart(2, "0");
      if (barRef.current) barRef.current.style.transform = `scaleY(${(Math.round(pos) + 1) / n})`;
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
      cards.forEach((card) => {
        card.style.transform = "";
        card.style.opacity = "";
        card.style.filter = "";
        card.style.zIndex = "";
      });
    };
  }, [pinned]);

  // Mobile stepper: fill the progress rail as the list scrolls by.
  useEffect(() => {
    const list = listRef.current;
    if (pinned || !list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const line = outerRef.current?.querySelector<HTMLElement>("[data-progress]");
    if (!line) return;
    let cleanup = () => {};
    let cancelled = false;
    loadMotion().then(({ animate, scroll }) => {
      if (cancelled) return;
      const animation = animate(line, { transform: ["scaleY(0)", "scaleY(1)"] }, { ease: "linear" });
      const stop = scroll(animation, { target: list, offset: ["start 75%", "end 55%"] });
      cleanup = () => {
        stop();
        animation.stop();
        line.style.transform = "";
      };
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [pinned]);

  return (
    <div
      ref={outerRef}
      className="relative"
      // One viewport of scrolling per card change.
      style={pinned ? { height: `${100 + (total - 1) * 75}svh` } : undefined}
    >
      <div className={clsx(pinned && "sticky top-0 flex h-[100svh] items-center")}>
        <div className={clsx("relative w-full", pinned && "grid grid-cols-12 items-center gap-10")}>
          {pinned && (
            <div aria-hidden className="col-span-4 flex items-stretch gap-6 self-center">
              <span className="relative w-px bg-line">
                <span ref={barRef} className="absolute inset-0 block origin-top bg-brand transition-transform duration-500" style={{ transform: `scaleY(${1 / total})` }} />
              </span>
              <div className="flex flex-col gap-3 py-2">
                <span
                  ref={counterRef}
                  data-current="01"
                  className="text-[clamp(4rem,2rem+5vw,7.5rem)] font-bold leading-none tracking-[-0.06em] text-brand before:content-[attr(data-current)]"
                />
                <span data-total={String(total).padStart(2, "0")} className="text-sm font-semibold tracking-[0.2em] text-line-strong before:content-['/_'_attr(data-total)]" />
              </div>
            </div>
          )}

          {/* Mobile stepper rail */}
          {!pinned && (
            <span aria-hidden className="absolute bottom-6 left-[1.125rem] top-6 w-px bg-line lg:hidden">
              <span data-progress="" className="stepper-progress block h-full w-full bg-brand" />
            </span>
          )}

          <ol
            ref={listRef}
            data-deck={pinned ? "pinned" : undefined}
            className={clsx(pinned ? "deck relative col-span-8 h-[min(26rem,60svh)]" : className)}
          >
            {children}
          </ol>
        </div>
      </div>
    </div>
  );
};
