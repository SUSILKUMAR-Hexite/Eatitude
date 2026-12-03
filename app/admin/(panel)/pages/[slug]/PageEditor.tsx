"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { savePage, type BlockEdit } from "../../actions";
import { ImageField, RichText, SaveBar, useSave, useUnsaved } from "../../ui";

export type EditItem = {
  clientId: string;
  section: string;
  kind: "text" | "button" | "image" | "list" | "form";
  label: string;
  content?: string;
  url?: string;
  alt?: string;
  listKey?: string;
};

/** `<a href="…"><span>Label</span></a>` ⇄ { href, label } */
const decode = (s: string) =>
  s.replace(/&(#\d+|#x[\da-f]+|amp|lt|gt|quot|#039|apos|nbsp);/gi, (m, e: string) => {
    const k = e.toLowerCase();
    if (k[0] === "#") return String.fromCodePoint(k[1] === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10));
    return ({ amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " } as Record<string, string>)[k] ?? m;
  });
const parseButton = (html: string) => {
  const href = decode(html.match(/href="([^"]*)"/)?.[1] ?? "");
  const label = decode(html.replace(/<[^>]+>/g, "").trim());
  return { href, label };
};
const buildButton = (href: string, label: string) =>
  `<a href="${href.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"><span>${label.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]!)}</span></a>`;

export function PageEditor({ slug, items }: { slug: string; items: EditItem[] }) {
  const [edits, setEdits] = useState<Record<string, BlockEdit>>({});
  const dirty = Object.keys(edits).length > 0;
  useUnsaved(dirty);
  const set = (clientId: string, patch: Partial<BlockEdit>) => setEdits((e) => ({ ...e, [clientId]: { ...e[clientId], clientId, ...patch } }));
  const { state, run } = useSave(() => savePage(slug, Object.values(edits)), () => setEdits({}));

  const sections = useMemo(() => {
    const out: { name: string; items: EditItem[] }[] = [];
    for (const it of items) {
      const last = out[out.length - 1];
      if (last && last.name === it.section) last.items.push(it);
      else out.push({ name: it.section, items: [it] });
    }
    return out;
  }, [items]);

  return (
    <>
      {sections.map((s, si) => (
        <div className="adm-card" key={`${s.name}-${si}`}>
          <h2>{s.name}</h2>
          <div className="fields" style={{ marginTop: 14 }}>
            {s.items.map((it) => {
              const e = edits[it.clientId];
              if (it.kind === "text")
                return (
                  <div key={it.clientId}>
                    <label className="f">{it.label}</label>
                    <RichText value={e?.content ?? it.content ?? ""} onChange={(v) => v !== it.content && set(it.clientId, { content: v })} />
                  </div>
                );
              if (it.kind === "button") {
                const b = parseButton(e?.content ?? it.content ?? "");
                return (
                  <div key={it.clientId} className="fields-2">
                    <div>
                      <label className="f">{it.label}: text</label>
                      <input type="text" value={b.label} onChange={(ev) => set(it.clientId, { content: buildButton(b.href, ev.target.value) })} />
                    </div>
                    <div>
                      <label className="f">{it.label}: link</label>
                      <input type="text" value={b.href} placeholder="/contact" onChange={(ev) => set(it.clientId, { content: buildButton(ev.target.value, b.label) })} />
                    </div>
                  </div>
                );
              }
              if (it.kind === "image")
                return (
                  <div key={it.clientId}>
                    <label className="f">{it.label}</label>
                    <ImageField url={e?.url ?? it.url ?? ""} alt={e?.alt ?? it.alt ?? ""} onChange={(v) => set(it.clientId, { url: v.url, alt: v.alt })} />
                  </div>
                );
              if (it.kind === "list")
                return (
                  <div key={it.clientId} className="notice ok">
                    <span aria-hidden>↳</span>
                    <span>
                      The cards here come from <b>{it.label}</b>. <Link className="link" href={`/admin/sections/${it.listKey}`}>Edit {it.label}</Link>
                    </span>
                  </div>
                );
              return (
                <div key={it.clientId} className="notice">
                  <span aria-hidden>ℹ</span>
                  <span>The form appears here. Its submissions go to <Link className="link" href="/admin/leads">Leads</Link> and are emailed to the addresses in Settings.</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <SaveBar dirty={dirty} state={state} onSave={run} />
    </>
  );
}
