'use client';
import { useRef } from "react";
import clsx from "clsx";
import { useInView } from "@/utils/useInView";

// Fades and slides the card in when it enters the viewport (CSS in globals.css).
export const WhileInViewCard = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0 });

  return (
    <div ref={ref} className={clsx("card reveal-card", { "in-view": inView }, className)}>
      {children}
    </div>
  );
};
