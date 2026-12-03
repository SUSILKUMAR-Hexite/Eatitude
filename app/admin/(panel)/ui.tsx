"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { listMedia, uploadMedia, type MediaRow } from "./actions";

/* ---------- rich text (inline: bold, orange highlight, link, line break) ---------- */

export function RichText({
  value,
  onChange,
  placeholder,
  id,
  minHeight,
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  id?: string;
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Only push the value into the DOM when it changes from outside (keeps the caret in place while typing).
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) ref.current.innerHTML = value || "";
  }, [value]);

  const emit = () => onChange(ref.current?.innerHTML.replace(/<br>$/, "") ?? "");
  const wrap = (tag: "strong" | "em") => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed || !ref.current?.contains(sel.anchorNode)) return;
    const range = sel.getRangeAt(0);
    // Toggle off when the selection is already inside that tag.
    let n: Node | null = range.commonAncestorContainer;
    while (n && n !== ref.current) {
      if (n.nodeName.toLowerCase() === tag) {
        const el = n as HTMLElement;
        el.replaceWith(...Array.from(el.childNodes));
        emit();
        return;
      }
      n = n.parentNode;
    }
    const el = document.createElement(tag);
    el.appendChild(range.extractContents());
    range.insertNode(el);
    sel.removeAllRanges();
    emit();
  };
  const link = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !ref.current?.contains(sel.anchorNode)) return alert("Select the text to link first.");
    const href = prompt("Link address (https://… or /page):", "https://");
    if (!href || !/^(https?:\/\/|\/|mailto:|tel:)/.test(href)) return;
    const range = sel.getRangeAt(0);
    const a = document.createElement("a");
    a.href = href;
    a.appendChild(range.extractContents());
    range.insertNode(a);
    emit();
  };
  const clear = () => {
    if (!ref.current) return;
    ref.current.innerHTML = ref.current.innerHTML.replace(/<(?!br\b)[^>]+>/gi, "");
    emit();
  };

  return (
    <div className="rt-wrap">
      <div className="rt-bar" onMouseDown={(e) => e.preventDefault()}>
        <button type="button" title="Bold" onClick={() => wrap("strong")}><b>B</b></button>
        <button type="button" title="Orange highlight" onClick={() => wrap("em")} style={{ color: "#e96f24", fontWeight: 700 }}>A</button>
        <button type="button" title="Link" onClick={link}>Link</button>
        <button type="button" title="Line break" onClick={() => { document.execCommand("insertLineBreak"); emit(); }}>↵</button>
        <button type="button" title="Remove formatting" onClick={clear}>Clear</button>
      </div>
      <div
        ref={ref}
        id={id}
        className="rt"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        data-placeholder={placeholder}
        style={minHeight ? { minHeight } : undefined}
        onInput={emit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            document.execCommand("insertLineBreak");
            emit();
          }
        }}
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
        }}
      />
    </div>
  );
}

/* ---------- unsaved changes + save bar ---------- */

export function useUnsaved(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);
}

export type SaveState = { saving: boolean; msg: string; kind: "" | "ok" | "bad" };

export function SaveBar({ dirty, state, onSave, extra, label = "Save changes" }: { dirty: boolean; state: SaveState; onSave: () => void; extra?: ReactNode; label?: string }) {
  const text = state.saving ? "Saving…" : state.msg || (dirty ? "You have unsaved changes" : "All changes saved");
  const cls = state.saving ? "" : state.kind || (dirty ? "dirty" : "");
  return (
    <div className="adm-savebar">
      <span className={`msg ${cls}`} role="status" aria-live="polite">{text}</span>
      {extra}
      <button type="button" className="btn p" disabled={state.saving || !dirty} onClick={onSave}>
        {label}
      </button>
    </div>
  );
}

export function useSave<T>(action: () => Promise<{ ok: true } & T | { ok: false; error: string }>, onDone?: (r: { ok: true } & T) => void) {
  const [state, setState] = useState<SaveState>({ saving: false, msg: "", kind: "" });
  const run = useCallback(async () => {
    setState({ saving: true, msg: "", kind: "" });
    const r = await action().catch((e) => ({ ok: false as const, error: String(e?.message ?? e) }));
    if (r.ok) {
      setState({ saving: false, msg: "Saved. The website is updated.", kind: "ok" });
      onDone?.(r);
    } else setState({ saving: false, msg: r.error, kind: "bad" });
  }, [action, onDone]);
  return { state, run, reset: () => setState({ saving: false, msg: "", kind: "" }) };
}

/* ---------- modal ---------- */

export function Modal({ title, onClose, children, actions }: { title: string; onClose: () => void; children: ReactNode; actions?: ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="adm-modal-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="adm-modal" role="dialog" aria-modal="true" aria-label={title}>
        <header>
          <h2>{title}</h2>
          {actions}
          <button type="button" className="btn sm" onClick={onClose}>Close</button>
        </header>
        <div className="body">{children}</div>
      </div>
    </div>
  );
}

/* ---------- media ---------- */

export function UploadButton({ onUploaded, label = "Upload image", className = "btn" }: { onUploaded: (m: MediaRow) => void; label?: string; className?: string }) {
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <button type="button" className={className} disabled={busy} onClick={() => input.current?.click()}>
        {busy ? "Uploading…" : label}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/svg+xml"
        hidden
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (!file) return;
          setBusy(true);
          const fd = new FormData();
          fd.append("file", file);
          const r = await uploadMedia(fd);
          setBusy(false);
          if (r.ok) onUploaded(r.media);
          else alert(r.error);
        }}
      />
    </>
  );
}

export function MediaPicker({ onPick, onClose }: { onPick: (m: MediaRow) => void; onClose: () => void }) {
  const [items, setItems] = useState<MediaRow[] | null>(null);
  const [q, setQ] = useState("");
  useEffect(() => {
    listMedia().then(setItems).catch(() => setItems([]));
  }, []);
  const shown = (items ?? []).filter((m) => !q || `${m.title} ${m.alt}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <Modal
      title="Choose an image"
      onClose={onClose}
      actions={<UploadButton className="btn p sm" onUploaded={(m) => onPick(m)} label="Upload new" />}
    >
      <input type="search" placeholder="Search images…" value={q} onChange={(e) => setQ(e.target.value)} style={{ marginBottom: 14 }} />
      {items === null ? (
        <p className="muted">Loading…</p>
      ) : shown.length === 0 ? (
        <div className="empty">No images yet. Upload one.</div>
      ) : (
        <div className="media-grid">
          {shown.map((m) => (
            <button type="button" key={m.id} className="media" onClick={() => onPick(m)} title={m.title}>
              <span className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.url} alt={m.alt} loading="lazy" />
              </span>
              <span className="meta">{m.title || m.key}</span>
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
}

export function ImageField({ url, alt, onChange, altLabel = "Alt text (describes the image for Google and screen readers)" }: { url: string; alt: string; onChange: (v: { url: string; alt: string }) => void; altLabel?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fields">
      <div className="img-field">
        <span className="thumb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {url ? <img src={url} alt="" /> : <span className="muted sm">No image</span>}
        </span>
        <div className="row">
          <button type="button" className="btn sm" onClick={() => setOpen(true)}>{url ? "Change image" : "Choose image"}</button>
          {url && <button type="button" className="btn sm danger" onClick={() => onChange({ url: "", alt })}>Remove</button>}
        </div>
      </div>
      <div>
        <label className="f">{altLabel}</label>
        <input type="text" value={alt} onChange={(e) => onChange({ url, alt: e.target.value })} />
      </div>
      {open && (
        <MediaPicker
          onClose={() => setOpen(false)}
          onPick={(m) => {
            onChange({ url: m.url, alt: alt || m.alt });
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

export function SvgField({ value, onChange, id }: { value: string; onChange: (v: string) => void; id?: string }) {
  const file = useRef<HTMLInputElement>(null);
  const [raw, setRaw] = useState(false);
  return (
    <div className="row" style={{ alignItems: "flex-start" }}>
      <span className="svg-prev" dangerouslySetInnerHTML={{ __html: value || "" }} />
      <div className="grow fields" style={{ gap: 8 }}>
        <div className="row">
          <button type="button" className="btn sm" onClick={() => file.current?.click()}>Upload .svg</button>
          <button type="button" className="btn sm" onClick={() => setRaw((r) => !r)}>{raw ? "Hide code" : "Paste SVG code"}</button>
          {value && <button type="button" className="btn sm danger" onClick={() => onChange("")}>Remove</button>}
        </div>
        {raw && <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} spellCheck={false} style={{ fontFamily: "monospace", fontSize: 12 }} />}
        <input
          ref={file}
          type="file"
          accept=".svg,image/svg+xml"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            const text = await f.text();
            if (!/^\s*(<\?xml[^>]*>\s*)?<svg[\s>]/i.test(text.replace(/<!--[\s\S]*?-->/g, ""))) return alert("That file is not an SVG icon.");
            onChange(text.replace(/<\?xml[^>]*>/, "").replace(/<!--[\s\S]*?-->/g, "").trim());
          }}
        />
      </div>
    </div>
  );
}
