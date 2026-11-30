"use client";

import { RefObject, useEffect, useState } from "react";

// Lightweight replacement for motion's useInView: no animation library needed.
export const useInView = (
  ref: RefObject<Element | null>,
  { once = true, amount = 0.2 }: { once?: boolean; amount?: number } = {}
) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: amount }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, once, amount]);

  return inView;
};
