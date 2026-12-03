"use client";

import { useState } from "react";
import { deleteMedia, updateMedia, type MediaRow } from "../actions";
import { Modal, UploadButton } from "../ui";

const size = (n: number | null) => (!n ? "" : n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.round(n / 1024)} KB`);

export function MediaLibrary({ initial }: { initial: MediaRow[] }) {
  const [items, setItems] = useState(initial);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<MediaRow | null>(null);
  const [alt, setAlt] = useState("");
  const [msg, setMsg] = useState("");

  const shown = items.filter((m) => !q || `${m.title} ${m.alt} ${m.key}`.toLowerCase().includes(q.toLowerCase()));
  const open = (m: MediaRow) => (setSel(m), setAlt(m.alt), setMsg(""));
  const abs = (u: string) => (u.startsWith("/") ? `${location.origin}${u}` : u);

  return (
    <>
      <div className="row" style={{ marginBottom: 14 }}>
        <input type="search" placeholder="Search by name or alt text…" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
        <UploadButton className="btn p" onUploaded={(m) => (setItems((l) => [m, ...l]), open(m))} />
      </div>
      {shown.length === 0 ? (
        <div className="empty">No images.</div>
      ) : (
        <div className="media-grid">
          {shown.map((m) => (
            <button type="button" key={m.id} className="media" onClick={() => open(m)}>
              <span className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.url} alt={m.alt} loading="lazy" />
              </span>
              <span className="meta">{m.title || m.key}</span>
              {!m.alt && <span className="chip warn" style={{ position: "absolute", top: 6, right: 6 }}>No alt</span>}
            </button>
          ))}
        </div>
      )}

      {sel && (
        <Modal title={sel.title || "Image"} onClose={() => setSel(null)}>
          <div style={{ display: "grid", gap: 18, gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)" }}>
            <div className="media" style={{ border: 0 }}>
              <span className="thumb" style={{ aspectRatio: "auto", minHeight: 260 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sel.url} alt={sel.alt} />
              </span>
            </div>
            <div className="fields">
              <div>
                <label className="f" htmlFor="malt">Alt text</label>
                <input id="malt" type="text" value={alt} onChange={(e) => setAlt(e.target.value)} />
                <div className="help">Describe the image. Used as default alt text when this image is picked.</div>
              </div>
              <div>
                <label className="f">Address</label>
                <div className="row" style={{ flexWrap: "nowrap" }}>
                  <input type="text" readOnly value={abs(sel.url)} onFocus={(e) => e.target.select()} />
                  <button type="button" className="btn sm" onClick={() => navigator.clipboard.writeText(abs(sel.url)).then(() => setMsg("Copied"))}>Copy</button>
                </div>
              </div>
              <div className="muted sm">{sel.mime} · {size(sel.size)} · added {new Date(sel.created_at).toLocaleDateString("en-IN")}</div>
              {msg && <div className="sm" style={{ color: msg === "Copied" || msg === "Saved" ? "#7ee2a8" : "#ff9b95" }}>{msg}</div>}
              <div className="row">
                <button
                  type="button"
                  className="btn p sm"
                  onClick={async () => {
                    const r = await updateMedia(sel.id, alt);
                    if (r.ok) {
                      setItems((l) => l.map((m) => (m.id === sel.id ? { ...m, alt } : m)));
                      setMsg("Saved");
                    } else setMsg(r.error);
                  }}
                >
                  Save alt text
                </button>
                <button
                  type="button"
                  className="btn sm danger"
                  onClick={async () => {
                    if (!confirm("Delete this image?")) return;
                    const r = await deleteMedia(sel.id);
                    if (r.ok) {
                      setItems((l) => l.filter((m) => m.id !== sel.id));
                      setSel(null);
                    } else setMsg(r.error);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
