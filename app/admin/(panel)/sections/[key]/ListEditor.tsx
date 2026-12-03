"use client";

import { useState } from "react";
import { listByKey, type Field } from "@/lib/cms/schema";
import { saveList } from "../../actions";
import { ImageField, RichText, SaveBar, SvgField, useSave, useUnsaved } from "../../ui";

type Item = Record<string, unknown> & { _id: string };
let seq = 0;
const withId = (i: Record<string, unknown>): Item => ({ ...i, _id: `i${++seq}` });
const plain = (html: unknown) => String(html ?? "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

export function ListEditor({ listKey, initial }: { listKey: string; initial: Record<string, unknown>[] }) {
  const def = listByKey(listKey)!;
  const [items, setItems] = useState<Item[]>(() => initial.map(withId));
  const [open, setOpen] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  useUnsaved(dirty);

  const { state, run } = useSave(
    () => saveList(listKey, items.map(({ _id, ...rest }) => rest)), // eslint-disable-line @typescript-eslint/no-unused-vars
    () => setDirty(false),
  );

  const update = (id: string, name: string, value: unknown) => {
    setItems((list) => list.map((it) => (it._id === id ? { ...it, [name]: value } : it)));
    setDirty(true);
  };
  const move = (idx: number, by: number) => {
    setItems((list) => {
      const next = [...list];
      const [it] = next.splice(idx, 1);
      next.splice(Math.max(0, Math.min(next.length, idx + by)), 0, it);
      return next;
    });
    setDirty(true);
  };
  const remove = (id: string) => {
    if (!confirm("Remove this item?")) return;
    setItems((list) => list.filter((it) => it._id !== id));
    setDirty(true);
  };
  const add = () => {
    const blank: Record<string, unknown> = {};
    for (const f of def.fields) blank[f.name] = f.type === "image" ? { link: "", altText: "", title: "" } : f.type === "select" ? (filter !== "all" ? filter : f.options?.[0]?.value) : "";
    const it = withId(blank);
    setItems((list) => [...list, it]);
    setOpen(it._id);
    setDirty(true);
  };

  const typeField = def.fields.find((f) => f.type === "select");
  const shown = items.map((it, idx) => ({ it, idx })).filter(({ it }) => filter === "all" || !typeField || it[typeField.name] === filter);
  const iconField = def.fields.find((f) => f.type === "svg");
  const imageField = def.fields.find((f) => f.type === "image");

  const fieldInput = (it: Item, f: Field) => {
    const id = `${it._id}-${f.name}`;
    const v = it[f.name];
    switch (f.type) {
      case "textarea":
        return <textarea id={id} value={String(v ?? "")} onChange={(e) => update(it._id, f.name, e.target.value)} />;
      case "richline":
        return <RichText id={id} value={String(v ?? "").replace(/<br\s*\/?>/gi, "<br>")} onChange={(h) => update(it._id, f.name, h)} />;
      case "number":
        return <input id={id} type="number" value={v == null ? "" : String(v)} onChange={(e) => update(it._id, f.name, e.target.value)} />;
      case "svg":
        return <SvgField id={id} value={String(v ?? "")} onChange={(s) => update(it._id, f.name, s)} />;
      case "image": {
        const img = (v ?? {}) as { link?: string; altText?: string; title?: string };
        return (
          <ImageField
            url={img.link ?? ""}
            alt={img.altText ?? ""}
            onChange={({ url, alt }) => update(it._id, f.name, { link: url, altText: alt, title: alt || img.title || "" })}
          />
        );
      }
      case "select":
        return (
          <select id={id} value={String(v ?? "")} onChange={(e) => update(it._id, f.name, e.target.value)}>
            {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        );
      default:
        return <input id={id} type={f.type === "url" ? "url" : "text"} value={String(v ?? "")} onChange={(e) => update(it._id, f.name, e.target.value)} />;
    }
  };

  return (
    <>
      <div className="row" style={{ marginBottom: 14, justifyContent: "space-between" }}>
        {typeField ? (
          <div className="row" role="group" aria-label="Filter">
            {[{ value: "all", label: "All" }, ...(typeField.options ?? [])].map((o) => (
              <button key={o.value} type="button" className={`btn sm${filter === o.value ? " p" : ""}`} onClick={() => setFilter(o.value)}>
                {o.label.split(":")[0]} ({o.value === "all" ? items.length : items.filter((i) => i[typeField.name] === o.value).length})
              </button>
            ))}
          </div>
        ) : (
          <span className="muted">{items.length} items · reorder with the arrows</span>
        )}
        <button type="button" className="btn p" onClick={add}>+ Add item</button>
      </div>

      {shown.length === 0 && <div className="empty">No items. Click “Add item”.</div>}

      {shown.map(({ it, idx }) => {
        const isOpen = open === it._id;
        const title = plain(it[def.titleField]) || "Untitled";
        return (
          <div className="item" key={it._id}>
            <div className="item-h" onClick={() => setOpen(isOpen ? null : it._id)}>
              <span className="n">{idx + 1}</span>
              {iconField && it[iconField.name] ? <span className="ic" dangerouslySetInnerHTML={{ __html: String(it[iconField.name]) }} /> : null}
              {imageField && (it[imageField.name] as { link?: string })?.link ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={(it[imageField.name] as { link: string }).link} alt="" style={{ height: 26, maxWidth: 60, objectFit: "contain" }} />
              ) : null}
              <span className="t">{title}</span>
              {typeField && <span className={`chip ${it[typeField.name] === "internal" ? "brand" : ""}`}>{String(it[typeField.name]) === "internal" ? "Internal" : "External"}</span>}
              <span className="row" style={{ gap: 4 }} onClick={(e) => e.stopPropagation()}>
                <button type="button" className="btn icon sm" title="Move up" disabled={idx === 0} onClick={() => move(idx, -1)}>↑</button>
                <button type="button" className="btn icon sm" title="Move down" disabled={idx === items.length - 1} onClick={() => move(idx, 1)}>↓</button>
                <button type="button" className="btn icon sm danger" title="Remove" onClick={() => remove(it._id)}>✕</button>
              </span>
              <span className="muted" aria-hidden>{isOpen ? "▴" : "▾"}</span>
            </div>
            {isOpen && (
              <div className="item-b fields" style={{ paddingTop: 16 }}>
                {def.fields.map((f) => (
                  <div key={f.name}>
                    <label className="f" htmlFor={`${it._id}-${f.name}`}>
                      {f.label}
                      {f.required ? " *" : ""}
                    </label>
                    {fieldInput(it, f)}
                    {f.help && <div className="help">{f.help}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <SaveBar dirty={dirty} state={state} onSave={run} />
    </>
  );
}
