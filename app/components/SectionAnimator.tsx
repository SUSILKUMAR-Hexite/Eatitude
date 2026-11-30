"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/utils/useInView";

// Adds `section-animate` to the parent section once it scrolls into view.
export const SectionAnimator = ({ once = true }: { once?: boolean }) => {
  const thisRef = useRef<HTMLSpanElement | null>(null);
  const targetRef = useRef<HTMLElement | null>(null);
  const animationClass = "section-animate";

  useEffect(() => {
    if (!thisRef.current) return;
    targetRef.current = thisRef.current.parentElement;
  }, []);

  const isInView = useInView(targetRef, { once, amount: 0.2 });

  useEffect(() => {
    const target = targetRef.current;

    if (!target) return;

    if (isInView) {
      target.classList.add(animationClass);
    } else if (!once) {
      target.classList.remove(animationClass);
    }
  }, [isInView, once]);

  return <span ref={thisRef} aria-hidden />;
};
