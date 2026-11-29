"use client";

import { useRef, type ReactNode } from "react";

/**
 * Tracks the pointer over `[data-tile]` children and exposes its position as
 * --mx / --my on the hovered tile, for the CSS radial spotlight (transform only).
 */
export const SpotlightTiles = ({ children, className }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const tile = (e.target as HTMLElement).closest<HTMLElement>("[data-tile]");
    if (!tile || !ref.current?.contains(tile)) return;
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    tile.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} className={className} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
};
