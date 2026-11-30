"use client";

import { useEffect, useId, useRef } from "react";
import clsx from "clsx";
import { loadMotion } from "./loadMotion";

const TICKS = Array.from({ length: 48 }, (_, i) => i);

/**
 * Abstract hero composition built only from SVG/CSS in brand colours:
 * a plate with orbiting rings, a dial of ticks, rising steam and a warm
 * gradient glow that follows the cursor. Decorative (aria-hidden).
 * Rotation and steam are CSS animations (paused for reduced motion).
 */
export const HeroArt = ({ className, compact = false }: { className?: string; compact?: boolean }) => {
  // Unique gradient ids per instance: the page can render more than one HeroArt
  // (mobile + desktop), and url(#id) would otherwise resolve to a hidden copy.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = useRef<HTMLDivElement | null>(null);
  const glowA = useRef<HTMLDivElement | null>(null);
  const glowB = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const spring = { type: "spring" as const, stiffness: 40, damping: 16, mass: 1.2 };

    let animate: Awaited<ReturnType<typeof loadMotion>>["animate"] | null = null;
    let cancelled = false;
    loadMotion().then((m) => {
      if (!cancelled) animate = m.animate;
    });

    const onMove = (e: PointerEvent) => {
      if (!animate) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const y = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
      if (glowA.current) animate(glowA.current, { x: x * 140, y: y * 140 }, spring);
      if (glowB.current) animate(glowB.current, { x: x * -90, y: y * -90 }, spring);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className={clsx("hero-art", { "hero-art--compact": compact }, className)}>
      <div ref={glowA} className="hero-glow hero-glow--a" />
      <div ref={glowB} className="hero-glow hero-glow--b" />
      {/* Each moving part is its own HTML layer, so rotation/steam run on the compositor. */}
      <div className="ha-layer ha-spin ha-spin--slow">
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          {TICKS.map((i) => (
            <line
              key={i}
              x1="300"
              y1={i % 4 === 0 ? 14 : 22}
              x2="300"
              y2="32"
              stroke={i % 12 === 0 ? "#e96f24" : "#383838"}
              strokeWidth={i % 12 === 0 ? 2 : 1}
              transform={`rotate(${i * 7.5} 300 300)`}
            />
          ))}
        </svg>
      </div>
      <div className="ha-layer ">
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          <defs>
            <radialGradient id={`${uid}-plate`} cx="0.42" cy="0.38" r="0.7">
              <stop offset="0" stopColor="#1d1d1d" />
              <stop offset="1" stopColor="#0c0c0c" />
            </radialGradient>
          </defs>
          <circle cx="300" cy="300" r="250" fill="none" stroke="#606060" strokeWidth="1" strokeDasharray="2 9" opacity="0.6" />
          <circle cx="300" cy="300" r="200" fill={`url(#${uid}-plate)`} stroke="#383838" strokeWidth="1" />
          <circle cx="300" cy="300" r="152" fill="none" stroke="#e4e6e7" strokeOpacity="0.12" strokeWidth="1" />
          <circle cx="300" cy="300" r="146" fill="none" stroke="#e4e6e7" strokeOpacity="0.05" strokeWidth="6" />
        </svg>
      </div>
      <div className="ha-layer ha-spin ha-spin--reverse">
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          <defs>
            <linearGradient id={`${uid}-brand`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e96f24" />
              <stop offset="1" stopColor="#e27735" />
            </linearGradient>
          </defs>
          <circle cx="300" cy="300" r="176" fill="none" stroke={`url(#${uid}-brand)`} strokeWidth="2" strokeLinecap="round" strokeDasharray="250 856" />
          <circle cx="300" cy="300" r="176" fill="none" stroke="#e5a178" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="40 1066" strokeDashoffset="-520" />
        </svg>
      </div>
      <div className="ha-layer ha-spin">
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          <defs>
            <linearGradient id={`${uid}-copper`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e5a178" />
              <stop offset="1" stopColor="#a7653d" />
            </linearGradient>
          </defs>
          <circle cx="300" cy="50" r="9" fill="#e96f24" />
          <circle cx="300" cy="550" r="5" fill={`url(#${uid}-copper)`} />
          <circle cx="76" cy="190" r="3" fill="#d9d9d9" opacity="0.6" />
        </svg>
      </div>
      <div className="ha-layer ">
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          <defs>
            <radialGradient id={`${uid}-core`} cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#f0945b" />
              <stop offset="0.55" stopColor="#e96f24" />
              <stop offset="1" stopColor="#291a10" />
            </radialGradient>
          </defs>
          <circle cx="300" cy="300" r="78" fill={`url(#${uid}-core)`} />
          <path d="M252 270a62 62 0 0 1 58-48" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
          <circle cx="300" cy="300" r="96" fill="none" stroke="#e96f24" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      </div>
      <div className="ha-layer ha-steam" style={{ animationDelay: "0s" }}>
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          <path d="M270 196c-14-18 14-30 0-50s12-30 0-46" fill="none" stroke="#e4e6e7" strokeLinecap="round" strokeWidth="2" />
        </svg>
      </div>
      <div className="ha-layer ha-steam" style={{ animationDelay: "1.2s" }}>
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          <path d="M300 190c-16-20 16-32 0-54s14-32 0-50" fill="none" stroke="#e4e6e7" strokeLinecap="round" strokeWidth="2" />
        </svg>
      </div>
      <div className="ha-layer ha-steam" style={{ animationDelay: "2.4s" }}>
        <svg viewBox="0 0 600 600" className="hero-art-svg" focusable="false">
          <path d="M330 196c-14-18 14-30 0-50s12-30 0-46" fill="none" stroke="#e4e6e7" strokeLinecap="round" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
};
