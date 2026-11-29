import { createElement, type HTMLAttributes, type ReactNode } from "react";

type StaggerProps = HTMLAttributes<HTMLElement> & {
  as?: keyof HTMLElementTagNameMap;
  /** CSS selector (relative to this element) for the items to stagger. Defaults to direct children. */
  items?: string;
  delay?: number;
  amount?: number;
  children?: ReactNode;
};

/** Staggered reveal of a list's items (60–90 ms apart). Server-safe; see MotionManager. */
export const Stagger = ({ as = "div", items, delay, amount, children, ...rest }: StaggerProps) =>
  createElement(
    as,
    {
      ...rest,
      "data-stagger": items ?? "",
      "data-delay": delay,
      "data-amount": amount ?? 0.1,
    },
    children,
  );
