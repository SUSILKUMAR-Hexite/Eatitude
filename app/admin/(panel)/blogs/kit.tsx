"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { MediaPicker, Modal } from "../ui";

/* ---------------------------------------------------------------- api */

export class ApiError extends Error {
  constructor(message: string, public status: number, public data: Record<string, unknown>) {
    super(message);
  }
}

/** JSON fetch to the admin/public API; throws ApiError with the server's message. */
export async function api<T = Record<string, unknown>>(url: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(url, {
    method: init?.method ?? "GET",
    headers: init?.body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.message || data.error || `Request failed (${res.status})`, res.status, data);
  return data as T;
}

/* ---------------------------------------------------------------- toasts */

type Toast = { id: number; text: string; kind: "ok" | "bad" };
let push: ((t: Omit<Toast, "id">) => void) | null = null;
export const toast = (text: string, kind: "ok" | "bad" = "ok") => push?.({ text, kind });

export function Toasts() {
  const [list, setList] = useState<Toast[]>([]);
  useEffect(() => {
    push = (t) => {
      const id = Date.now() + Math.random();
      setList((l) => [...l, { ...t, id }]);
      setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 4500);
    };
    return () => {
      push = null;
    };
  }, []);
  return (
    <div className="bt-toasts" aria-live="polite">
      {list.map((t) => (
        <div key={t.id} className={`bt-toast ${t.kind}`} role={t.kind === "bad" ? "alert" : "status"}>
          {t.text}
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- switch */

export function Switch({ checked, onChange, label, id }: { checked: boolean; onChange: (v: boolean) => void; label: ReactNode; id?: string }) {
  return (
    <label className="bt-switch" htmlFor={id}>
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="track" aria-hidden />
      <span>{label}</span>
    </label>
  );
}

/* ---------------------------------------------------------------- counter */

export function Counter({ n, min, max, hardMax }: { n: number; min?: number; max: number; hardMax?: number }) {
  const bad = hardMax ? n > hardMax : false;
  const warn = !bad && n > 0 && ((min && n < min) || n > max);
  return (
    <span className={`bt-count${bad ? " bad" : warn ? " warn" : n ? " ok" : ""}`}>
      {n}
      {hardMax ? ` / ${hardMax}` : ""} characters
      {n > 0 && min && n < min ? ` (aim for ${min}–${max})` : ""}
      {n > max && !hardMax ? ` (over ${max}; Google may cut it)` : ""}
    </span>
  );
}

/* ---------------------------------------------------------------- crop + upload */

async function uploadBlob(blob: Blob, name: string, alt: string): Promise<string> {
  const fd = new FormData();
  fd.append("image", blob, name);
  fd.append("alt", alt);
  const res = await fetch("/api/admin/blogs/upload-image", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error(data.message || "Upload failed");
  return data.url as string;
}

/**
 * Crop dialog locked to an aspect ratio: drag to move, slider to zoom.
 * Produces a WebP of `outWidth` × (outWidth / aspect).
 */
function CropDialog({ file, aspect, outWidth, onDone, onCancel }: { file: File; aspect: number; outWidth: number; onDone: (b: Blob) => void; onCancel: () => void }) {
  const [src] = useState(() => URL.createObjectURL(file));
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0.5, y: 0.5 }); // centre of the crop in image fractions
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const [busy, setBusy] = useState(false);

  const [fw, setFw] = useState(560);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setFw(el.clientWidth || 560));
    ro.observe(el);
    return () => ro.disconnect();
  }, [img]);

  useEffect(() => () => URL.revokeObjectURL(src), [src]);
  useEffect(() => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.src = src;
  }, [src]);

  // Crop size in image pixels at the current zoom (zoom 1 = largest crop that fits).
  const crop = useCallback(() => {
    if (!img) return { w: 0, h: 0, x: 0, y: 0 };
    const iw = img.naturalWidth, ih = img.naturalHeight;
    let w = iw, h = iw / aspect;
    if (h > ih) {
      h = ih;
      w = ih * aspect;
    }
    w /= zoom;
    h /= zoom;
    const x = Math.min(Math.max(pos.x * iw - w / 2, 0), iw - w);
    const y = Math.min(Math.max(pos.y * ih - h / 2, 0), ih - h);
    return { w, h, x, y };
  }, [img, zoom, pos, aspect]);

  const c = crop();
  const scale = c.w ? fw / c.w : 1;

  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !img) return;
    const dx = (e.clientX - drag.current.x) / scale / img.naturalWidth;
    const dy = (e.clientY - drag.current.y) / scale / img.naturalHeight;
    setPos({ x: Math.min(1, Math.max(0, drag.current.px - dx)), y: Math.min(1, Math.max(0, drag.current.py - dy)) });
  };
  const nudge = (e: React.KeyboardEvent) => {
    const step = 0.02;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    setPos((p) => ({ x: Math.min(1, Math.max(0, p.x + d[0])), y: Math.min(1, Math.max(0, p.y + d[1])) }));
  };

  const done = async () => {
    if (!img) return;
    setBusy(true);
    const k = crop();
    const outW = Math.min(outWidth, Math.round(k.w));
    const outH = Math.round(outW / aspect);
    const canvas = document.createElement("canvas");
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, k.x, k.y, k.w, k.h, 0, 0, outW, outH);
    canvas.toBlob((b) => (b ? onDone(b) : setBusy(false)), "image/webp", 0.88);
  };

  return (
    <Modal
      title={`Crop image (${aspect === 16 / 9 ? "16:9" : aspect === 4 / 3 ? "4:3" : aspect.toFixed(2)})`}
      onClose={onCancel}
      actions={
        <button type="button" className="btn p sm" onClick={done} disabled={!img || busy}>
          {busy ? "Saving…" : "Use this crop"}
        </button>
      }
    >
      <div
        ref={frame}
        className="bt-crop"
        style={{ aspectRatio: String(aspect) }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => (drag.current = null)}
        tabIndex={0}
        onKeyDown={nudge}
        aria-label="Crop area: drag or use the arrow keys to move the image"
      >
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            draggable={false}
            style={{ width: img.naturalWidth * scale, height: img.naturalHeight * scale, transform: `translate(${-c.x * scale}px, ${-c.y * scale}px)` }}
          />
        )}
      </div>
      <label className="f" htmlFor="bt-zoom" style={{ marginTop: 14 }}>Zoom</label>
      <input id="bt-zoom" type="range" min={1} max={4} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} style={{ width: "100%" }} />
      <p className="help">Drag the picture to choose what shows. The saved image is {Math.min(outWidth, Math.round(c.w))}×{Math.round(Math.min(outWidth, Math.round(c.w)) / aspect)} px.</p>
    </Modal>
  );
}

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/**
 * Image field: drag & drop or pick a file → crop → upload; or pick from the
 * media library; or paste a URL. Plus alt text and a preview.
 */
export function ImageInput({
  url,
  alt,
  onChange,
  aspect = 16 / 9,
  outWidth = 1600,
  altLabel = "Alt text (describes the image)",
  altMax = 160,
}: {
  url: string;
  alt: string;
  onChange: (v: { url: string; alt: string }) => void;
  aspect?: number;
  outWidth?: number;
  altLabel?: string;
  altMax?: number;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [picking, setPicking] = useState(false);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const take = (f: File | undefined | null) => {
    if (!f) return;
    if (!IMAGE_TYPES.includes(f.type)) return toast("Use a JPG, PNG, WebP or GIF image", "bad");
    if (f.size > 10 * 1024 * 1024) return toast("Images must be under 10 MB", "bad");
    if (f.type === "image/gif") {
      // Animated GIFs would lose their animation in a crop: upload as is.
      setBusy(true);
      uploadBlob(f, f.name, alt)
        .then((u) => onChange({ url: u, alt }))
        .catch((e) => toast(e.message, "bad"))
        .finally(() => setBusy(false));
      return;
    }
    setFile(f);
  };

  return (
    <div className="bt-image">
      <div
        className={`bt-drop${over ? " over" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          take(e.dataTransfer.files?.[0]);
        }}
        style={{ aspectRatio: String(aspect) }}
      >
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={alt} />
        ) : (
          <span className="muted sm">{busy ? "Uploading…" : "Drop an image here"}</span>
        )}
      </div>
      <div className="row" style={{ marginTop: 10, flexWrap: "wrap", gap: 8 }}>
        <button type="button" className="btn sm" onClick={() => input.current?.click()} disabled={busy}>
          {url ? "Replace…" : "Upload…"}
        </button>
        <button type="button" className="btn sm" onClick={() => setPicking(true)}>Media library</button>
        {url && (
          <button type="button" className="btn sm danger" onClick={() => onChange({ url: "", alt })}>Remove</button>
        )}
        <input ref={input} type="file" accept={IMAGE_TYPES.join(",")} hidden onChange={(e) => { take(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
      <label className="f" style={{ marginTop: 10 }}>Or paste an image URL</label>
      <input type="url" value={url} placeholder="https://… or /media/…" onChange={(e) => onChange({ url: e.target.value.trim(), alt })} />
      <label className="f" style={{ marginTop: 10 }}>{altLabel}</label>
      <input type="text" value={alt} maxLength={altMax} onChange={(e) => onChange({ url, alt: e.target.value })} />

      {file && (
        <CropDialog
          file={file}
          aspect={aspect}
          outWidth={outWidth}
          onCancel={() => setFile(null)}
          onDone={async (blob) => {
            try {
              const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
              const u = await uploadBlob(blob, name, alt);
              onChange({ url: u, alt });
              toast("Image uploaded");
            } catch (e) {
              toast(e instanceof Error ? e.message : "Upload failed", "bad");
            }
            setFile(null);
          }}
        />
      )}
      {picking && (
        <MediaPicker
          onClose={() => setPicking(false)}
          onPick={(m) => {
            onChange({ url: m.url, alt: alt || m.alt });
            setPicking(false);
          }}
        />
      )}
    </div>
  );
}
