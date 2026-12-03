"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { slugify, type PostSection } from "@/lib/cms/schema";
import { deletePost, savePost, type PostInput } from "../../actions";
import { ImageField, RichText, SaveBar, useSave, useUnsaved } from "../../ui";

const KIND_LABEL: Record<PostSection["kind"], string> = { text: "Text", quote: "Quote", image: "Image", raw: "Imported block" };
const counter = (n: number, min: number, max: number) => (
  <span className="sm" style={{ color: n === 0 ? "#9aa0a4" : n < min || n > max ? "#ffd77a" : "#7ee2a8" }}>
    {n} characters{n ? (n < min ? ` (aim for ${min}–${max})` : n > max ? ` (over ${max}, may be cut in Google)` : " ✓") : ""}
  </span>
);

export function PostEditor({ initial, categories }: { initial: PostInput; categories: { id: number; name: string }[] }) {
  const router = useRouter();
  const [p, setP] = useState<PostInput>(initial);
  const [dirty, setDirty] = useState(false);
  const [slugTouched, setSlugTouched] = useState(!!initial.slug);
  useUnsaved(dirty);

  const set = <K extends keyof PostInput>(k: K, v: PostInput[K]) => {
    setP((x) => ({ ...x, [k]: v }));
    setDirty(true);
  };
  const setSection = (i: number, s: PostSection) => set("sections", p.sections.map((x, j) => (j === i ? s : x)));
  const moveSection = (i: number, by: number) => {
    const next = [...p.sections];
    const [s] = next.splice(i, 1);
    next.splice(Math.max(0, Math.min(next.length, i + by)), 0, s);
    set("sections", next);
  };
  const addSection = (kind: "text" | "quote" | "image") =>
    set("sections", [
      ...p.sections,
      kind === "text" ? { kind, heading: "", level: 2, paragraphs: [""] } : kind === "quote" ? { kind, text: "", author: "" } : { kind, url: "", alt: "" },
    ]);

  const { state, run } = useSave(
    () => savePost({ ...p, slug: p.slug || slugify(p.title) }),
    (r) => {
      setDirty(false);
      if (!p.id) router.replace(`/admin/blog/${r.id}`);
      else setP((x) => ({ ...x, slug: r.slug }));
    },
  );

  const seoTitle = p.seo.title || p.title;
  const url = `eatitude.com/blog/${p.id ?? "…"}/${p.slug || slugify(p.title) || "post-url"}`;

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>{p.id ? "Edit post" : "New post"}</h1>
          <p>{p.status === "publish" ? "Published: changes go live when you save." : "Draft: not visible on the website until you publish."}</p>
        </div>
        <div className="row">
          {p.id && p.status === "publish" && <a className="btn" href={`/blog/${p.id}/${p.slug}`} target="_blank" rel="noopener">View ↗</a>}
          {p.id && (
            <button
              type="button"
              className="btn danger"
              onClick={async () => {
                if (!confirm("Delete this post permanently?")) return;
                const r = await deletePost(p.id!);
                if (r.ok) router.push("/admin/blog");
                else alert(r.error);
              }}
            >
              Delete
            </button>
          )}
        </div>
      </div>

      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "minmax(0, 1fr) minmax(260px, 320px)", alignItems: "start" }} className="post-grid">
        <div>
          <div className="adm-card fields">
            <div>
              <label className="f" htmlFor="pt">Title *</label>
              <input
                id="pt"
                type="text"
                value={p.title}
                style={{ fontSize: 18, fontWeight: 600 }}
                onChange={(e) => {
                  set("title", e.target.value);
                  if (!slugTouched) setP((x) => ({ ...x, title: e.target.value, slug: slugify(e.target.value) }));
                }}
              />
            </div>
            <div>
              <label className="f" htmlFor="ps">URL slug</label>
              <input id="ps" type="text" value={p.slug} onChange={(e) => (setSlugTouched(true), set("slug", e.target.value))} onBlur={() => set("slug", slugify(p.slug))} />
              <div className="help">{url}{p.id && initial.slug && p.slug !== initial.slug ? " · the old address will redirect to the new one" : ""}</div>
            </div>
          </div>

          <div className="sec-h">Content</div>
          {p.sections.map((s, i) => (
            <div className="item" key={i}>
              <div className="item-h" style={{ cursor: "default" }}>
                <span className="n">{i + 1}</span>
                <span className="t">{KIND_LABEL[s.kind]}{s.kind === "text" && s.heading ? `: ${s.heading.replace(/<[^>]+>/g, "")}` : ""}</span>
                <span className="row" style={{ gap: 4 }}>
                  <button type="button" className="btn icon sm" title="Move up" disabled={i === 0} onClick={() => moveSection(i, -1)}>↑</button>
                  <button type="button" className="btn icon sm" title="Move down" disabled={i === p.sections.length - 1} onClick={() => moveSection(i, 1)}>↓</button>
                  <button type="button" className="btn icon sm danger" title="Remove section" onClick={() => confirm("Remove this section?") && set("sections", p.sections.filter((_, j) => j !== i))}>✕</button>
                </span>
              </div>
              <div className="item-b fields" style={{ paddingTop: 14 }}>
                {s.kind === "text" && (
                  <>
                    <div className="row" style={{ alignItems: "flex-end" }}>
                      <div className="grow">
                        <label className="f">Heading (optional)</label>
                        <input type="text" value={s.heading.replace(/<[^>]+>/g, "")} onChange={(e) => setSection(i, { ...s, heading: e.target.value })} />
                      </div>
                      <select value={s.level} onChange={(e) => setSection(i, { ...s, level: Number(e.target.value) })} style={{ width: 90 }} aria-label="Heading level">
                        <option value={2}>H2</option>
                        <option value={3}>H3</option>
                      </select>
                    </div>
                    {s.paragraphs.map((para, j) => (
                      <div key={j}>
                        <div className="row" style={{ justifyContent: "space-between" }}>
                          <label className="f">Paragraph {j + 1}</label>
                          {s.paragraphs.length > 1 && (
                            <button type="button" className="link sm" onClick={() => setSection(i, { ...s, paragraphs: s.paragraphs.filter((_, k) => k !== j) })}>remove</button>
                          )}
                        </div>
                        <RichText minHeight={90} value={para} onChange={(v) => setSection(i, { ...s, paragraphs: s.paragraphs.map((x, k) => (k === j ? v : x)) })} />
                      </div>
                    ))}
                    <button type="button" className="btn sm" style={{ justifySelf: "start" }} onClick={() => setSection(i, { ...s, paragraphs: [...s.paragraphs, ""] })}>+ Paragraph</button>
                  </>
                )}
                {s.kind === "quote" && (
                  <>
                    <div><label className="f">Quote</label><RichText value={s.text} onChange={(v) => setSection(i, { ...s, text: v })} /></div>
                    <div><label className="f">Author (optional)</label><RichText value={s.author} onChange={(v) => setSection(i, { ...s, author: v })} /></div>
                  </>
                )}
                {s.kind === "image" && <ImageField url={s.url} alt={s.alt} onChange={(v) => setSection(i, { ...s, ...v })} />}
                {s.kind === "raw" && <p className="muted sm">This block came from WordPress and is kept exactly as it was. Remove it or leave it.</p>}
              </div>
            </div>
          ))}
          <div className="row" style={{ marginTop: 12 }}>
            <span className="muted sm">Add section:</span>
            <button type="button" className="btn sm" onClick={() => addSection("text")}>+ Text</button>
            <button type="button" className="btn sm" onClick={() => addSection("image")}>+ Image</button>
            <button type="button" className="btn sm" onClick={() => addSection("quote")}>+ Quote</button>
          </div>
        </div>

        <div style={{ display: "grid", gap: 16 }}>
          <div className="adm-card fields">
            <h2>Publish</h2>
            <div>
              <label className="f" htmlFor="pst">Status</label>
              <select id="pst" value={p.status} onChange={(e) => set("status", e.target.value as PostInput["status"])}>
                <option value="draft">Draft (hidden)</option>
                <option value="publish">Published</option>
              </select>
            </div>
            <div>
              <label className="f" htmlFor="pd">Publish date</label>
              <input id="pd" type="datetime-local" value={p.date} onChange={(e) => set("date", e.target.value)} />
              <div className="help">A future date schedules the post.</div>
            </div>
          </div>

          <div className="adm-card fields">
            <h2>Cover image</h2>
            <ImageField
              url={p.featuredImage?.sourceUrl ?? ""}
              alt={p.featuredImage?.altText ?? ""}
              onChange={(v) => set("featuredImage", v.url ? { sourceUrl: v.url, altText: v.alt } : null)}
            />
          </div>

          <div className="adm-card">
            <h2>Categories</h2>
            <div className="fields" style={{ gap: 8, marginTop: 10 }}>
              {categories.length === 0 && <span className="muted sm">No categories yet.</span>}
              {categories.map((c) => (
                <label key={c.id} className="row" style={{ gap: 8, cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={p.categoryIds.includes(c.id)}
                    onChange={(e) => set("categoryIds", e.target.checked ? [...p.categoryIds, c.id] : p.categoryIds.filter((x) => x !== c.id))}
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </div>

          <div className="adm-card fields">
            <h2>SEO</h2>
            <div>
              <label className="f" htmlFor="seot">SEO title</label>
              <input id="seot" type="text" value={p.seo.title} placeholder={p.title} onChange={(e) => set("seo", { ...p.seo, title: e.target.value })} />
              {counter(seoTitle.length, 30, 60)}
            </div>
            <div>
              <label className="f" htmlFor="seod">Meta description</label>
              <textarea id="seod" value={p.seo.metaDesc} onChange={(e) => set("seo", { ...p.seo, metaDesc: e.target.value })} />
              {counter(p.seo.metaDesc.length, 120, 160)}
            </div>
            <div>
              <label className="f" htmlFor="seok">Focus keywords</label>
              <input id="seok" type="text" value={p.seo.metaKeywords} placeholder="restaurant consulting, menu design" onChange={(e) => set("seo", { ...p.seo, metaKeywords: e.target.value })} />
            </div>
            <div style={{ border: "1px solid #2c2f31", borderRadius: 10, padding: 12, background: "#101112" }}>
              <div className="muted sm" style={{ marginBottom: 4 }}>Google preview</div>
              <div style={{ color: "#8ab4f8", fontSize: 16, lineHeight: 1.3 }}>{seoTitle || "Post title"}</div>
              <div style={{ color: "#7ee2a8", fontSize: 12 }}>{url}</div>
              <div className="sm" style={{ color: "#bdc1c6", marginTop: 3 }}>{p.seo.metaDesc || "Add a meta description so Google shows a useful summary."}</div>
            </div>
          </div>
        </div>
      </div>

      <SaveBar dirty={dirty || !p.id} state={state} onSave={run} label={p.id ? "Save post" : "Create post"} />
      <style>{`@media (max-width: 1100px) { .post-grid { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
