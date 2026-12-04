"use client";

import { useEffect, useRef, useState } from "react";

/** Split at sentence ends into chunks of ≤ max chars (Chrome stops long utterances after ~15 s). */
function chunk(text: string, max = 220): string[] {
  const sentences = text.replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g) ?? [];
  const out: string[] = [];
  let cur = "";
  const push = (s: string) => {
    if (s.trim()) out.push(s.trim());
  };
  for (const s of sentences) {
    if (s.length > max) {
      push(cur);
      cur = "";
      // A very long sentence: break at commas, then spaces.
      let rest = s;
      while (rest.length > max) {
        let cut = rest.lastIndexOf(", ", max);
        if (cut < max / 2) cut = rest.lastIndexOf(" ", max);
        if (cut <= 0) cut = max;
        push(rest.slice(0, cut + 1));
        rest = rest.slice(cut + 1);
      }
      cur = rest;
    } else if ((cur + s).length > max) {
      push(cur);
      cur = s;
    } else cur += s;
  }
  push(cur);
  return out;
}

/**
 * "Listen to this article" (Web Speech API). `segments`: title, intro, then
 * each heading followed by its text; every heading is its own utterance.
 */
export function ListenButton({ segments, lang = "en-IN" }: { segments: string[]; lang?: string }) {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const run = useRef(0);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined");
    const stopAll = () => {
      run.current++;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
    window.addEventListener("pagehide", stopAll);
    return () => {
      window.removeEventListener("pagehide", stopAll);
      stopAll();
    };
  }, []);

  // A different article: stop whatever was playing.
  useEffect(() => {
    run.current++;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    setState("idle");
  }, [segments]);

  if (!supported || !segments.length) return null;

  const pickVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    const base = lang.split("-")[0];
    return voices.find((v) => v.lang === lang) ?? voices.find((v) => v.lang.startsWith(base)) ?? null;
  };

  const play = () => {
    const synth = window.speechSynthesis;
    if (state === "paused") {
      synth.resume();
      setState("playing");
      return;
    }
    synth.cancel();
    const id = ++run.current;
    const queue = segments.flatMap((s) => chunk(s));
    const voice = pickVoice();
    let i = 0;
    const next = () => {
      if (run.current !== id) return; // cancelled: a stale onend does nothing
      if (i >= queue.length) {
        setState("idle");
        return;
      }
      const u = new SpeechSynthesisUtterance(queue[i++]);
      u.lang = voice?.lang ?? lang;
      if (voice) u.voice = voice;
      u.rate = 1;
      u.onend = next;
      u.onerror = () => {
        if (run.current === id) setState("idle");
      };
      synth.speak(u);
    };
    setState("playing");
    next();
  };

  const pause = () => {
    window.speechSynthesis.pause();
    setState("paused");
  };
  const stop = () => {
    run.current++;
    window.speechSynthesis.cancel();
    setState("idle");
  };

  return (
    <div className="bl-listen" role="group" aria-label="Listen to this article">
      <svg viewBox="0 0 24 24" aria-hidden className="bl-listen-ic">
        <path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="bl-listen-t">Listen to this article</span>
      {state === "playing" ? (
        <button type="button" onClick={pause} aria-label="Pause">Pause</button>
      ) : (
        <button type="button" onClick={play} aria-label={state === "paused" ? "Resume" : "Play"}>
          {state === "paused" ? "Resume" : "Play"}
        </button>
      )}
      {state !== "idle" && (
        <button type="button" onClick={stop} aria-label="Stop">Stop</button>
      )}
    </div>
  );
}
