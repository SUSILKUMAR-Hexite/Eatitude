"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";

export type StepLabel = { num: string; title: string };

/**
 * Sticky-scroll steps (desktop): the left column stays pinned and shows the
 * current step's number and title while the step items scroll by on the right.
 * The pinned labels are drawn with CSS generated content (aria-hidden) so the
 * step titles are not duplicated in the page text. Mobile: simple stack.
 *
 * Children must mark each step with `data-step={index}`.
 */
export const StickySteps = ({
  steps,
  children,
  className,
}: {
  steps: StepLabel[];
  children: ReactNode;
  className?: string;
}) => {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = [...list.querySelectorAll<HTMLElement>("[data-step]")];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    listRef.current
      ?.querySelectorAll<HTMLElement>("[data-step]")
      .forEach((item) => item.toggleAttribute("data-current", Number(item.dataset.step) === active));
  }, [active]);

  return (
    <div className={clsx("sticky-steps grid gap-x-10 lg:grid-cols-12", className)}>
      <div aria-hidden className="hidden lg:col-span-5 lg:block">
        <div className="steps-pin">
          <div className="steps-pin-stage">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="steps-pin-item"
                data-state={i === active ? "on" : i < active ? "past" : "next"}
                data-num={step.num}
                data-title={step.title}
              />
            ))}
          </div>
          <div className="steps-pin-track">
            <span
              className="steps-pin-bar"
              style={{ transform: `scaleX(${(active + 1) / Math.max(steps.length, 1)})` }}
            />
          </div>
        </div>
      </div>
      <div ref={listRef} className="lg:col-span-7">
        {children}
      </div>
    </div>
  );
};
