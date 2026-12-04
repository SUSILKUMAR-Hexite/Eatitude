"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { BlogListing } from "@/lib/blog/store";
import { formatDay } from "@/components/blog/format";
import { api, toast } from "./kit";

type Stats = { total: number; published: number; drafts: number; totalViews: number };

export function ArticlesTab() {
  const [rows, setRows] = useState<BlogListing[] | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const q = new URLSearchParams();
      if (search.trim()) q.set("search", search.trim());
      if (status) q.set("status", status);
      const r = await api<{ data: BlogListing[]; stats: Stats }>(`/api/admin/blogs?${q}`);
      setRows(r.data);
      setStats(r.stats);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not load articles", "bad");
      setRows([]);
    }
  }, [search, status]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const toggle = async (p: BlogListing) => {
    setBusy(p.id);
    try {
      const r = await api<{ isPublished: boolean }>(`/api/admin/blogs/${p.id}/publish`, { method: "PATCH" });
      toast(r.isPublished ? `Published "${p.title}"` : `"${p.title}" is now a draft`);
      await load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "bad");
    }
    setBusy(null);
  };

  const remove = async (p: BlogListing) => {
    if (!confirm(`Delete "${p.title}" permanently? This cannot be undone.`)) return;
    setBusy(p.id);
    try {
      await api(`/api/admin/blogs/${p.id}`, { method: "DELETE" });
      toast("Article deleted");
      await load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "bad");
    }
    setBusy(null);
  };

  const live = (p: BlogListing) => p.isPublished && new Date(p.publishedAt) <= new Date();

  return (
    <>
      <div className="adm-grid bt-stats">
        <div className="adm-stat"><b>{stats?.total ?? "–"}</b><span>Total</span></div>
        <div className="adm-stat"><b>{stats?.published ?? "–"}</b><span>Published</span></div>
        <div className="adm-stat"><b>{stats?.drafts ?? "–"}</b><span>Drafts</span></div>
        <div className="adm-stat"><b>{stats ? stats.totalViews.toLocaleString("en-IN") : "–"}</b><span>Total views</span></div>
      </div>

      <div className="adm-card">
        <div className="row" style={{ gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
          <input type="search" placeholder="Search title, address or excerpt…" value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: "1 1 260px" }} aria-label="Search articles" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status" style={{ width: "auto" }}>
            <option value="">All articles</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>

        {rows === null ? (
          <p className="muted">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="empty">
            {search || status ? "No articles match." : "No articles yet."} <Link className="link" href="/admin/blogs/new">Write one</Link>
          </div>
        ) : (
          <div className="tbl-wrap">
            <table className="t">
              <thead>
                <tr>
                  <th>Article</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th style={{ textAlign: "right" }}>Views</th>
                  <th><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/admin/blogs/edit/${p.id}`}><b>{p.title}</b></Link>
                      <div className="muted sm">
                        {p.category} · {p.path}
                        {p.isFeatured && <span className="chip brand" style={{ marginLeft: 6 }}>Featured</span>}
                      </div>
                    </td>
                    <td>
                      {live(p) ? (
                        <span className="chip ok">Published</span>
                      ) : p.isPublished ? (
                        <span className="chip warn" title="Goes live on its publish date">Scheduled</span>
                      ) : (
                        <span className="chip">Draft</span>
                      )}
                    </td>
                    <td className="sm">{formatDay(p.publishedAt)}</td>
                    <td className="sm" style={{ textAlign: "right" }}>{p.views.toLocaleString("en-IN")}</td>
                    <td>
                      <div className="row" style={{ gap: 6, justifyContent: "flex-end", flexWrap: "nowrap" }}>
                        <Link className="btn sm" href={`/admin/blogs/edit/${p.id}`}>Edit</Link>
                        <a className="btn sm" href={`${p.path}?preview=true`} target="_blank" rel="noopener">Preview</a>
                        <button type="button" className="btn sm" onClick={() => toggle(p)} disabled={busy === p.id}>
                          {p.isPublished ? "Unpublish" : "Publish"}
                        </button>
                        <button type="button" className="btn sm danger" onClick={() => remove(p)} disabled={busy === p.id}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
