"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const I = {
  home: "M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  page: "M6 2h9l5 5v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm8 1v5h5",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  blog: "M4 4h16v16H4zM8 8h8M8 12h8M8 16h5",
  tag: "M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01",
  image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01",
  inbox: "M22 12h-6l-2 3h-4l-2-3H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z",
  cog: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14.1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9.9 3V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5.9z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  tool: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z",
  key: "M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4",
  out: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  ext: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3",
};
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

export function Sidebar({ user, newLeads }: { user: { name: string; email: string; role: string }; newLeads: number }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const nav = (href: string, label: string, icon: keyof typeof I, badge?: number) => (
    <Link href={href} aria-current={path === href || (href !== "/admin/dashboard" && path.startsWith(href + "/")) ? "page" : undefined}>
      <Icon d={I[icon]} />
      {label}
      {badge ? <span className="adm-badge">{badge}</span> : null}
    </Link>
  );
  return (
    <>
      <button type="button" className="btn sm adm-burger" onClick={() => setOpen(true)} aria-label="Open menu">☰ Menu</button>
      <aside className={`adm-side${open ? " open" : ""}`} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
        <div className="adm-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/eatitude_logo_orange_white.svg" alt="Eatitude" />
          <span className="muted sm">Admin</span>
        </div>
        <nav className="adm-nav">
          {nav("/admin/dashboard", "Dashboard", "home")}
          {nav("/admin/leads", "Leads", "inbox", newLeads)}
          <div className="adm-nav-h">Website</div>
          {nav("/admin/pages", "Page text", "page")}
          {nav("/admin/sections", "Sections & lists", "list")}
          {nav("/admin/blog", "Blog posts", "blog")}
          {nav("/admin/categories", "Blog categories", "tag")}
          {nav("/admin/media", "Media library", "image")}
          <div className="adm-nav-h">Tools</div>
          {nav("/admin/tools", "Top sheet tool", "tool")}
          <a href="/" target="_blank" rel="noopener"><Icon d={I.ext} />View website</a>
          {user.role === "admin" && (
            <>
              <div className="adm-nav-h">Admin</div>
              {nav("/admin/settings", "Settings", "cog")}
              {nav("/admin/users", "Users", "users")}
            </>
          )}
          <div className="adm-nav-h">Account</div>
          {nav("/admin/account", "My password", "key")}
          <a
            href="/admin"
            onClick={async (e) => {
              e.preventDefault();
              await fetch("/api/admin/logout", { method: "POST" });
              router.push("/admin");
              router.refresh();
            }}
          >
            <Icon d={I.out} />
            Sign out
          </a>
        </nav>
        <div className="adm-me">
          <b>{user.name || user.email}</b>
          {user.email} · {user.role}
        </div>
      </aside>
    </>
  );
}
