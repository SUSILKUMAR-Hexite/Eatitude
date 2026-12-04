"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_KEY || "";

// The Turnstile script loads only on pages that render this component
// (contact and career), not site-wide.
const Turnstile = ({ onVerify }: {onVerify: (token: string) => void}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  // True straight away if the script was loaded by an earlier visit to a form page.
  const [ready, setReady] = useState(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Cloudflare global has no types
    () => typeof window !== "undefined" && !!(window as any).turnstile
  );

  const markReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Cloudflare global has no types
    const w: any = window;

    if (!sitekey) {
      // No captcha configured (local development): let the form submit. The server
      // still rejects submissions in production unless TURNSTILE_SECRET is set.
      console.warn("Turnstile: NEXT_PUBLIC_TURNSTILE_KEY is not set, so the captcha is skipped.");
      onVerify("no-captcha");
      return;
    }

    if (!ready || !w.turnstile || !containerRef.current) return;

    let widget: string | undefined;
    try {
      widget = w.turnstile.render(containerRef.current, {
        sitekey,
        callback: (token: string) => onVerify(token),
      });
    } catch (e) {
      // Never let a captcha problem crash the page.
      console.error("Turnstile failed to render:", e);
      return;
    }

    return () => {
      try {
        w.turnstile.remove(widget);
      } catch (e) {
        console.log(`Issue in turnstile: ${e}`)
      }
    };
  }, [ready]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
        onReady={markReady}
      />
      <div ref={containerRef} className="fixed bottom-0 right-0 z-[-1] opacity-0"/>
    </>
  );
};

export default Turnstile;
