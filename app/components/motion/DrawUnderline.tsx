import type { ReactNode } from "react";

/**
 * Hand-drawn brush stroke under a highlighted phrase. The stroke "draws"
 * itself (a clip-path wipe) when the phrase scrolls into view; see MotionManager.
 */
export const BrushStroke = () => (
  <svg
    aria-hidden
    focusable="false"
    className="mark-stroke"
    viewBox="0 0 200 14"
    preserveAspectRatio="none"
  >
    <path
      d="M3 9.5C28 5.2 52 4.1 78 5.6c22 1.3 40 3.6 62 3.1 19-.4 36-3 57-5.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export const DrawUnderline = ({ children }: { children: ReactNode }) => (
  <span className="mark" data-anim="">
    {children}
    <BrushStroke />
  </span>
);
