"use client";

import { useEffect, useRef } from "react";

const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_KEY || "";

const Turnstile = ({ onVerify }: {onVerify: (token: string) => void}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const w: any = window;

    if (!w.turnstile || !containerRef.current) return;

    const widget = w.turnstile.render(containerRef.current, {
      sitekey,
      callback: (token: string) => onVerify(token),
    });

    return () => {
      try {
        w.turnstile.remove(widget);
      } catch (e) {
        console.log(`Issue in turnstile: ${e}`)
      }
    };
  }, []);

  return <div ref={containerRef} className="fixed bottom-0 right-0 z-[-1] opacity-0"/>;
};

export default Turnstile;
