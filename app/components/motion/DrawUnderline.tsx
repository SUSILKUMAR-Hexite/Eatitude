import type { ReactNode } from "react";

/**
 * Highlighted phrase with a hand-drawn brush stroke underneath. The stroke is
 * CSS generated content (.mark::after), so it adds nothing to the page text;
 * it "draws" itself (a clip-path wipe) once the phrase scrolls into view
 * (MotionManager sets data-revealed). Visible without JS.
 */
export const DrawUnderline = ({ children }: { children: ReactNode }) => (
  <span className="mark" data-anim="">
    {children}
  </span>
);
