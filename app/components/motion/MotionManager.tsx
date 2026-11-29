"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadMotion } from "./loadMotion";

type MotionModule = Awaited<ReturnType<typeof loadMotion>>;
let M: MotionModule | null = null;

/*
 * One observer drives every scroll reveal on the site, so pages can stay
 * Server Components and simply mark elements with data attributes
 * (see <Reveal>, <Stagger>, <Odometer>, MixedWords' <mark>/<em>).
 *
 * Elements are visible in the server HTML. The inline script in the root
 * layout adds `js` to <html> before first paint; CSS then hides unrevealed
 * elements (transform/opacity/clip-path only) until they scroll into view.
 * If this component never mounts, that script removes `js` again, so
 * content can never stay hidden.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

const SELECTOR = [
  "[data-reveal]",
  ".reveal",
  "[data-stagger]",
  "[data-odometer]",
  "[data-draw]",
  ".mark[data-anim]",
  ".em",
].join(",");

const seen = new WeakSet<Element>();

const done = (el: HTMLElement) => {
  el.dataset.revealed = "true";
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const run = (el: HTMLElement) => {
  if (!M) return;
  const { animate, stagger } = M;
  const delay = Number(el.dataset.delay || 0);

  if (el.hasAttribute("data-stagger")) {
    const selector = el.dataset.stagger || ":scope > *";
    const items = el.querySelectorAll<HTMLElement>(selector);
    if (!items.length) return done(el);
    animate(
      items,
      { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
      { duration: 0.7, ease: EASE, delay: stagger(0.075, { startDelay: delay }) },
    ).then(() => done(el));
    return;
  }

  if (el.hasAttribute("data-odometer")) {
    const digits = el.querySelectorAll<HTMLElement>("[data-digit]");
    let longest = 0;
    digits.forEach((digit, i) => {
      const target = Number(digit.dataset.digit);
      const duration = 1.5 + i * 0.14;
      longest = Math.max(longest, duration);
      animate(
        digit,
        { transform: ["translateY(0em)", `translateY(${target * -1.1}em)`] },
        { duration, ease: EASE, delay },
      );
    });
    const suffix = el.querySelector<HTMLElement>("[data-suffix]");
    if (suffix) {
      animate(suffix, { opacity: [0, 1], transform: ["translateY(0.3em)", "translateY(0em)"] }, {
        duration: 0.5,
        ease: EASE,
        delay: delay + longest - 0.2,
      });
    }
    setTimeout(() => done(el), (delay + longest + 0.4) * 1000);
    return;
  }

  if (el.hasAttribute("data-draw")) {
    const lines = el.querySelectorAll<HTMLElement>("[data-line]");
    lines.forEach((line, i) => {
      const axis = line.dataset.line === "y" ? "scaleY" : "scaleX";
      animate(line, { transform: [`${axis}(0)`, `${axis}(1)`] }, {
        duration: 0.7,
        ease: EASE,
        delay: delay + i * 0.35,
      });
    });
    setTimeout(() => done(el), (delay + lines.length * 0.35 + 0.8) * 1000);
    return;
  }

  if (el.classList.contains("mark") || el.classList.contains("em")) {
    // The brush stroke draw (mark) and shimmer (em) are CSS keyed off [data-revealed].
    return done(el);
  }

  const kind = el.dataset.reveal;
  const options = { duration: 0.85, ease: EASE, delay };

  const keyframes =
    kind === "clip"
      ? { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"] }
      : kind === "clip-x"
        ? { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }
        : kind === "fade"
          ? { opacity: [0, 1] }
          : kind === "scale"
            ? { opacity: [0, 1], transform: ["scale(0.96)", "scale(1)"] }
            : { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0px)"] };

  animate(el, keyframes, { ...options, duration: kind?.startsWith("clip") ? 1.1 : options.duration }).then(() =>
    done(el),
  );
};

const scan = () => {
  if (!M) return;
  const { inView } = M;
  const root = document.documentElement;
  const elements = document.querySelectorAll<HTMLElement>(SELECTOR);
  const reduced = prefersReducedMotion() || !root.classList.contains("js");

  elements.forEach((el) => {
    if (seen.has(el) || el.dataset.revealed) return;
    seen.add(el);

    if (reduced) return done(el);

    const amount = Number(el.dataset.amount || 0.2);
    // A fully clipped element never intersects (Chromium honours the target's
    // own clip-path), so clip reveals watch their parent instead.
    const target = el.dataset.reveal?.startsWith("clip") ? (el.parentElement ?? el) : el;
    const stop = inView(
      target,
      () => {
        run(el);
        stop();
      },
      { amount, margin: "0px 0px -6% 0px" },
    );
  });
};

export const MotionManager = () => {
  const pathname = usePathname();

  useEffect(() => {
    (window as Window & { __eatitudeMotion?: boolean }).__eatitudeMotion = true;
  }, []);

  useEffect(() => {
    let frame = 0;
    let cancelled = false;
    const start = async () => {
      M = await loadMotion();
      if (cancelled) return;
      frame = requestAnimationFrame(scan);
      observer.observe(document.body, { childList: true, subtree: true });
    };
    // Wait until the browser is idle so streamed segments have hydrated before
    // reveal attributes are written to their elements.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => start(), { timeout: 1200 })
      : window.setTimeout(() => start(), 300);

    // Catch content that streams in after the first scan (Suspense, client lists).
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
};
