import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Section heading pattern: an index eyebrow (CSS counter, "01 ——"), a large
 * display title and a muted subtitle. Pass the existing heading/paragraph
 * elements as children; their tags and copy are unchanged.
 */
export const SectionHeading = ({
  children,
  className,
  center = false,
}: {
  children: ReactNode;
  className?: string;
  center?: boolean;
}) => (
  <div className={clsx("section-head", { "section-head--center": center }, className)} data-reveal="up">
    {children}
  </div>
);
