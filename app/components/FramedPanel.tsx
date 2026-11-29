import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Large framed CTA panel. Hairline frame; an orange gradient line draws
 * itself around the edge when the panel scrolls into view, then a soft glint
 * travels along the top edge.
 */
export const FramedPanel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div
    data-draw=""
    data-amount={0.3}
    className="relative overflow-hidden border border-line bg-surface/50 px-6 py-16 sm:px-10 md:px-16 md:py-24"
  >
    <span aria-hidden className="frame-line top" data-line="x" />
    <span aria-hidden className="frame-line right" data-line="y" />
    <span aria-hidden className="frame-line bottom" data-line="x" />
    <span aria-hidden className="frame-line left" data-line="y" />
    <span aria-hidden className="frame-glint" />
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-full aspect-square w-[60rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgb(233_111_36/0.12),transparent)]" />
    <div className={clsx("relative", className)}>{children}</div>
  </div>
);
