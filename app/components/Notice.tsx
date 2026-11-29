"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const MESSAGES = 2;
const INTERVAL = 4200;

/**
 * Slim top strip. The two messages take turns, sliding/cross-fading
 * vertically. Pauses while hovered or focused; with reduced motion the
 * first message stays put. Hidden on /career*.
 */
export const Notice = () => {
  const pathname = usePathname();
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current) setActive((i) => (i + 1) % MESSAGES);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, []);

  if (pathname.startsWith("/career")) return null;

  const state = (i: number) => (i === active ? "active" : i < active ? "before" : "after");

  const textClasses = "text-[0.6875rem] md:text-xs font-semibold tracking-[0.04em]";

  return (
    <div
      className="relative z-[51] bg-brand-gradient px-4 py-1.5 text-surface"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="notice-stage mx-auto max-w-7xl">
        {["For job application visit our", "Willing to Join our team? visit our"].map((text, i) => (
          <p key={i} className={`notice-msg ${textClasses}`} data-state={state(i)} aria-hidden={active !== i}>
            <span aria-hidden className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-surface" />
            {text}{" "}
            <a
              href="/career"
              className="ml-1 underline underline-offset-2 decoration-surface/50 hover:decoration-surface"
              tabIndex={active === i ? undefined : -1}
            >
              Careers Page
            </a>
          </p>
        ))}
      </div>
    </div>
  );
};
