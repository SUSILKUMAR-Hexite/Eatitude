"use client";

import { useEffect, useState } from "react";

/** Copy link, WhatsApp, LinkedIn, X, Facebook, email. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, d: "M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6zM9 8.5c0 3.6 2.9 6.5 6.5 6.5l1.2-1.4-2-1-1 .8a5 5 0 0 1-3-3l.8-1-1-2z" },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, d: "M4 9h4v11H4zM6 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.6 0 4.5 2.3 4.5 5.4V20h-4v-5.2c0-1.4-.3-2.8-2-2.8s-2 1.3-2 2.7V20h-4z" },
    { name: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, d: "M4 4l16 16M20 4 4 20" },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, d: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z" },
    { name: "Email", href: `mailto:?subject=${t}&body=${u}`, d: "M3 5h18v14H3zM3 6l9 7 9-7" },
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };
  return (
    <div className="bl-share" role="group" aria-label="Share this article">
      <span className="bl-share-t">Share</span>
      <button type="button" onClick={copy} aria-label="Copy link" title="Copy link">
        <svg viewBox="0 0 24 24" aria-hidden><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
        <span className="bl-share-msg" aria-live="polite">{copied ? "Copied" : ""}</span>
      </button>
      {links.map((l) => (
        <a key={l.name} href={l.href} target={l.name === "Email" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={`Share on ${l.name}`} title={l.name}>
          <svg viewBox="0 0 24 24" aria-hidden><path d={l.d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      ))}
    </div>
  );
}

/** Counts one view per page load (published articles only). */
export function ViewBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    const url = `/api/public/blogs/${encodeURIComponent(slug)}/view`;
    if (navigator.sendBeacon) navigator.sendBeacon(url);
    else fetch(url, { method: "POST", keepalive: true }).catch(() => {});
  }, [slug]);
  return null;
}

/** Fixed banner on draft previews; pushes the fixed site header down. */
export function PreviewBanner({ draft }: { draft: boolean }) {
  useEffect(() => {
    document.documentElement.classList.add("bl-previewing");
    if (!document.title.includes("(Draft Preview)")) document.title = `${document.title} (Draft Preview)`;
    return () => document.documentElement.classList.remove("bl-previewing");
  }, []);
  return (
    <div className="bl-preview" role="status">
      {draft ? "PREVIEW MODE: this article is a draft and not publicly live" : "PREVIEW MODE: you are viewing this article as an admin"}
    </div>
  );
}
