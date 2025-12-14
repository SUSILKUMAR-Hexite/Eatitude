"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export const SectionAnimator = ({ once = true }: { once?: boolean }) => {
  const thisRef = useRef<HTMLSpanElement | null>(null);
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const animationClass = "section-animate";

  useEffect(() => {
    if (!thisRef.current) return;

    targetRef.current = thisRef.current.parentElement as HTMLElement | null;
  }, []);

  const isInView = useInView(targetRef, {
    once,
    amount: 0.2
    // margin: "0px 0px",
  });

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
