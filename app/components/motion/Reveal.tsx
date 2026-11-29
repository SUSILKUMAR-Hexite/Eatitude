import { createElement, type HTMLAttributes, type ReactNode } from "react";

type RevealVariant = "up" | "fade" | "clip" | "clip-x" | "scale";

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: keyof HTMLElementTagNameMap;
  variant?: RevealVariant;
  /** Seconds. */
  delay?: number;
  /** Fraction of the element that must be visible before it reveals. */
  amount?: number;
  children?: ReactNode;
};

/**
 * Scroll reveal. Server-safe: it only adds data attributes; MotionManager
 * animates it with motion when it enters the viewport. Visible without JS.
 * Never wrap above-the-fold hero content in this (use the CSS `hero-in` classes).
 */
export const Reveal = ({ as = "div", variant = "up", delay, amount, children, ...rest }: RevealProps) =>
  createElement(
    as,
    {
      ...rest,
      "data-reveal": variant,
      "data-delay": delay,
      "data-amount": amount,
    },
    children,
  );
