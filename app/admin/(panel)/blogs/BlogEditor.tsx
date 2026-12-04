"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  BLOG_DEFAULTS,
  countWords,
  readTimeOf,
  slugify,
  type CategoryWithCounts,
  type ComparisonTable,
  type Faq,
  type SchemaType,
} from "@/lib/blog/cms";
import type { BlogPost } from "@/lib/blog/store";
import { useUnsaved } from "../ui";
import { api, Counter, ImageInput, Switch, toast, Toasts } from "./kit";

/** ISO → "YYYY-MM-DDTHH:mm" in India time, for <input type="datetime-local">. */
const toLocal = (iso?: string) => {
  const t = iso ? Date.parse(iso) : Date.now();
  return new Date((Number.isNaN(t) ? Date.now() : t) + 5.5 * 3600_000).toISOString().slice(0, 16);
};

type P = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt: string;
  content: string;
  tags: string[];
  publishedAt: string;
  isFeatured: boolean;
  isPublished: boolean;
  authorName: string;
  authorTitle: string;
  authorAvatar: string;
  authorUrl: string;
  location: string;
  publisherName: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogImage: string;
  schemaType: SchemaType;
  faqs: Faq[];
  comparisonTables: ComparisonTable[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
  showSidebarForm: boolean;
  customReadTime: string;
};

const fromPost = (p?: BlogPost): P => ({
  title: p?.title ?? "",
  slug: p?.slug ?? "",
  category: p?.category ?? BLOG_DEFAULTS.category,
  excerpt: p?.excerpt ?? "",
  coverImage: p?.coverImage ?? "",
  coverImageAlt: p?.coverImageAlt ?? "",
  content: p?.content ?? "",
  tags: p?.tags ?? [],
  publishedAt: toLocal(p?.publishedAt),
  isFeatured: p?.isFeatured ?? false,
  isPublished: p?.isPublished ?? false,
  authorName: p?.authorName ?? BLOG_DEFAULTS.author,
  authorTitle: p?.authorTitle ?? "",
  authorAvatar: p?.authorAvatar ?? "",
  authorUrl: p?.authorUrl ?? "",
  location: p?.location ?? BLOG_DEFAULTS.location,
  publisherName: p?.publisherName ?? BLOG_DEFAULTS.brand,
  metaTitle: p?.metaTitle ?? "",
  metaDescription: p?.metaDescription ?? "",
  canonicalUrl: p?.canonicalUrl ?? "",
  ogImage: p?.ogImage ?? "",
  schemaType: p?.schemaType ?? "Article",
  faqs: p?.faqs ?? [],
  comparisonTables: p?.comparisonTables ?? [],
  ctaTitle: p?.ctaTitle ?? "",
  ctaDescription: p?.ctaDescription ?? "",
  ctaButtonText: p?.ctaButtonText ?? "",
  ctaButtonUrl: p?.ctaButtonUrl ?? "",
  showSidebarForm: p?.showSidebarForm ?? true,
  customReadTime: "",
});

const SCHEMA_HELP: Record<SchemaType, string> = {
  Article: "A standard guide or news-style article. The safe choice for most posts.",
  BlogPosting: "The same as Article, labelled as a blog post.",
  HowTo: "A step-by-step guide. Each ## section becomes one step, in order. Use only when the sections really are steps.",
  FAQPage: "A page that is mainly questions and answers. It must have FAQs.",
};

const CHEATSHEET: [string, string][] = [
  ["Text before the first ##", "Intro"],
  ["## Heading", "Section (listed in “In this guide”)"],
  ["### Sub-heading", "Sub-section"],
  ["- item  or  1. item", "Bullet / numbered list"],
  ["> text", "Callout"],
  ["---", "Divider"],
  ["![alt text](url)", "Image with caption"],
  ["| a | b |  +  |---|---|", "Table"],
  ["**bold**  *italic*  [text](url)", "Inline formatting"],
  ["## Quick Answer", "Highlighted summary box (2–4 bullets)"],
  ["## FAQs  +  ### Question?", "FAQ accordion (and FAQ schema)"],
];

function Section({ title, children, open = true, note }: { title: string; children: ReactNode; open?: boolean; note?: string }) {
  return (
    <details className="adm-card bt-sec" open={open}>
      <summary>
        <h2>{title}</h2>
        {note && <span className="muted sm">{note}</span>}
      </summary>
      <div className="fields">{children}</div>
    </details>
  );
}

function TagInput({ tags, onChange }: { tags: string[]; onChange: (t: string[]) => void }) {
  const [v, setV] = useState("");
  const add = (raw: string) => {
    const parts = raw.split(",").map((s) => s.trim().replace(/^#/, "")).filter(Boolean);
    const next = [...tags];
    for (const p of parts) if (!next.some((t) => t.toLowerCase() === p.toLowerCase()) && next.length < 20) next.push(p.slice(0, 40));
    onChange(next);
    setV("");
  };
  return (
    <div className="bt-tags">
      {tags.map((t) => (
        <span key={t} className="chip">
          #{t}
          <button type="button" onClick={() => onChange(tags.filter((x) => x !== t))} aria-label={`Remove tag ${t}`}>×</button>
        </span>
      ))}
      <input
        type="text"
        value={v}
        placeholder={tags.length ? "Add another…" : "Type a tag and press Enter or comma"}
        onChange={(e) => (e.target.value.includes(",") ? add(e.target.value) : setV(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (v.trim()) add(v);
          } else if (e.key === "Backspace" && !v && tags.length) onChange(tags.slice(0, -1));
        }}
        onBlur={() => v.trim() && add(v)}
        aria-label="Tags"
      />
    </div>
  );
}

function TablesEditor({ tables, onChange }: { tables: ComparisonTable[]; onChange: (t: ComparisonTable[]) => void }) {
  const set = (i: number, t: ComparisonTable) => onChange(tables.map((x, j) => (j === i ? t : x)));
  return (
    <>
      {tables.map((t, i) => (
        <div key={i} className="bt-table-ed">
          <div className="row" style={{ gap: 8 }}>
            <input type="text" placeholder="Table title, e.g. Dine-in vs cloud kitchen" value={t.title} onChange={(e) => set(i, { ...t, title: e.target.value })} />
            <button type="button" className="btn sm danger" onClick={() => onChange(tables.filter((_, j) => j !== i))}>Remove table</button>
          </div>
          <div className="tbl-wrap">
            <table className="t bt-grid">
              <thead>
                <tr>
                  {t.headers.map((h, c) => (
                    <th key={c}>
                      <input type="text" value={h} placeholder={c === 0 ? "(row labels)" : `Column ${c + 1}`} onChange={(e) => set(i, { ...t, headers: t.headers.map((x, k) => (k === c ? e.target.value : x)) })} aria-label={`Header ${c + 1}`} />
                      {t.headers.length > 2 && (
                        <button type="button" className="bt-x" aria-label={`Remove column ${c + 1}`} onClick={() => set(i, { ...t, headers: t.headers.filter((_, k) => k !== c), rows: t.rows.map((r) => r.filter((_, k) => k !== c)) })}>×</button>
                      )}
                    </th>
                  ))}
                  <th style={{ width: 40 }} />
                </tr>
              </thead>
              <tbody>
                {t.rows.map((r, ri) => (
                  <tr key={ri}>
                    {t.headers.map((_, c) => (
                      <td key={c}>
                        <input type="text" value={r[c] ?? ""} onChange={(e) => set(i, { ...t, rows: t.rows.map((rr, k) => (k === ri ? t.headers.map((__, cc) => (cc === c ? e.target.value : rr[cc] ?? "")) : rr)) })} aria-label={`Row ${ri + 1}, column ${c + 1}`} />
                      </td>
                    ))}
                    <td>
                      <button type="button" className="bt-x" aria-label={`Remove row ${ri + 1}`} onClick={() => set(i, { ...t, rows: t.rows.filter((_, k) => k !== ri) })}>×</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button type="button" className="btn sm" onClick={() => set(i, { ...t, rows: [...t.rows, t.headers.map(() => "")] })}>+ Row</button>
            <button type="button" className="btn sm" disabled={t.headers.length >= 10} onClick={() => set(i, { ...t, headers: [...t.headers, ""], rows: t.rows.map((r) => [...r, ""]) })}>+ Column</button>
          </div>
        </div>
      ))}
      <button type="button" className="btn sm" style={{ alignSelf: "flex-start" }} onClick={() => onChange([...tables, { title: "", headers: ["", "Option A", "Option B"], rows: [["", "", ""]] }])}>
        + Comparison table
      </button>
    </>
  );
}

export function BlogEditor({ initial }: { initial?: BlogPost }) {
  const router = useRouter();
  const [id, setId] = useState(initial?.id);
  const [p, setP] = useState<P>(() => fromPost(initial));
  const [dirty, setDirty] = useState(false);
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [cats, setCats] = useState<CategoryWithCounts[]>([]);
  const [custom, setCustom] = useState(false);
  const [saving, setSaving] = useState(false);
  const [path, setPath] = useState<string | null>(null);
  useUnsaved(dirty);

  useEffect(() => {
    api<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories")
      .then((r) => {
        setCats(r.categories);
        if (initial && !r.categories.some((c) => c.name.toLowerCase() === initial.category.toLowerCase())) setCustom(true);
      })
      .catch(() => setCustom(true));
  }, [initial]);

  // The article's public address (for Preview / View).
  useEffect(() => {
    if (!id) return;
    const cat = cats.find((c) => c.name.toLowerCase() === p.category.trim().toLowerCase());
    setPath(`/blog/${encodeURIComponent(cat?.slug ?? slugify(p.category || BLOG_DEFAULTS.category))}/${encodeURIComponent(p.slug)}`);
  }, [id, cats, p.category, p.slug]);

  const set = <K extends keyof P>(k: K, v: P[K]) => {
    setP((x) => ({ ...x, [k]: v, ...(k === "title" && !slugTouched ? { slug: slugify(String(v), "") } : {}) }));
    setDirty(true);
  };

  const words = useMemo(() => countWords(p.content), [p.content]);
  const live = p.isPublished && new Date(p.publishedAt) <= new Date(toLocal());

  /** Save; `publish`: true = publish, false = draft, undefined = keep. Returns the saved post. */
  const save = async (publish?: boolean): Promise<BlogPost | null> => {
    if (!p.title.trim()) {
      toast("Enter a title first", "bad");
      return null;
    }
    setSaving(true);
    try {
      const body = {
        ...p,
        isPublished: publish ?? p.isPublished,
        slug: p.slug || slugify(p.title, "post"),
        publishedAt: p.publishedAt,
        customReadTime: p.customReadTime || undefined,
        faqs: p.faqs.filter((f) => f.question.trim() && f.answer.trim()),
        comparisonTables: p.comparisonTables,
      };
      const r = id
        ? await api<{ data: BlogPost }>(`/api/admin/blogs/${id}`, { method: "PUT", body })
        : await api<{ data: BlogPost }>("/api/admin/blogs", { method: "POST", body });
      const saved = r.data;
      setP((x) => ({ ...fromPost(saved), customReadTime: x.customReadTime }));
      setSlugTouched(true);
      setDirty(false);
      if (!id) {
        setId(saved.id);
        router.replace(`/admin/blogs/edit/${saved.id}`);
      }
      // A typed-in category was added to the list on the server.
      api<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories").then((c) => setCats(c.categories)).catch(() => {});
      toast(saved.isPublished ? (publish ? "Published" : "Saved. Changes are live.") : "Saved as draft");
      return saved;
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not save", "bad");
      return null;
    } finally {
      setSaving(false);
    }
  };

  const preview = async () => {
    // Open the tab now (pop-up blockers allow it only straight from the click).
    const w = window.open("about:blank", "_blank");
    let target = path;
    if (!id || dirty) {
      const saved = await save();
      if (!saved) {
        w?.close();
        return;
      }
      const cat = cats.find((c) => c.name.toLowerCase() === saved.category.toLowerCase());
      target = `/blog/${encodeURIComponent(cat?.slug ?? slugify(saved.category))}/${encodeURIComponent(saved.slug)}`;
    }
    if (w) w.location.href = `${target}?preview=true`;
    else window.open(`${target}?preview=true`, "_blank");
  };

  const back = (e: React.MouseEvent) => {
    if (dirty && !confirm("You have unsaved changes. Leave without saving?")) e.preventDefault();
  };

  const seoTitle = p.metaTitle || p.title;
  const seoDesc = p.metaDescription || p.excerpt;
  const urlPreview = `eatitude.com${path ?? `/blog/${slugify(p.category || BLOG_DEFAULTS.category)}/${p.slug || "article-address"}`}`;

  return (
    <>
      <div className="adm-head">
        <div>
          <div className="adm-crumb"><Link href="/admin/blogs" onClick={back}>Blog</Link> /</div>
          <h1>{id ? "Edit article" : "New article"}</h1>
          <p>
            {!id ? "Not saved yet." : live ? "Published: saving updates the live article." : p.isPublished ? "Scheduled: it goes live on its publish date." : "Draft: not visible on the website."}
          </p>
        </div>
        {id && live && path && (
          <a className="btn" href={path} target="_blank" rel="noopener">View live ↗</a>
        )}
      </div>

      <div className="bt-editor">
        <div className="bt-editor-main">
          <Section title="Basics">
            <div>
              <label className="f" htmlFor="pt">Title *</label>
              <input id="pt" type="text" maxLength={300} value={p.title} onChange={(e) => set("title", e.target.value)} />
            </div>
            <div>
              <label className="f" htmlFor="ps">URL slug *</label>
              <input
                id="ps"
                type="text"
                value={p.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value);
                }}
                onBlur={() => p.slug && set("slug", slugify(p.slug, ""))}
              />
              <p className="help">Address: <b>{urlPreview}</b>{!slugTouched && " (follows the title until you edit it)"}</p>
            </div>
            <div>
              <label className="f" htmlFor="pc">Category *</label>
              {custom ? (
                <div className="row" style={{ gap: 8 }}>
                  <input id="pc" type="text" maxLength={60} value={p.category} placeholder="New category name" onChange={(e) => set("category", e.target.value)} />
                  {cats.length > 0 && <button type="button" className="btn sm" onClick={() => { setCustom(false); set("category", cats[0].name); }}>Choose from list</button>}
                </div>
              ) : (
                <select
                  id="pc"
                  value={cats.some((c) => c.name === p.category) ? p.category : ""}
                  onChange={(e) => {
                    if (e.target.value === "__custom") {
                      setCustom(true);
                      set("category", "");
                    } else set("category", e.target.value);
                  }}
                >
                  {!cats.some((c) => c.name === p.category) && <option value="">{p.category || "Choose…"}</option>}
                  {cats.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                  <option value="__custom">Custom…</option>
                </select>
              )}
            </div>
            <div>
              <label className="f" htmlFor="pe">Excerpt (shown on article cards)</label>
              <textarea id="pe" rows={3} maxLength={400} value={p.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
              <Counter n={p.excerpt.length} min={80} max={200} />
            </div>
          </Section>

          <Section title="Cover image" note="16:9, ideally 1600×900">
            <ImageInput url={p.coverImage} alt={p.coverImageAlt} onChange={(v) => { set("coverImage", v.url); set("coverImageAlt", v.alt); }} />
          </Section>

          <Section title="Article content" note={`${words.toLocaleString("en-IN")} words · ${p.customReadTime || readTimeOf(words)}`}>
            <textarea
              className="bt-md"
              rows={26}
              spellCheck
              value={p.content}
              onChange={(e) => set("content", e.target.value)}
              placeholder={"Start with 1–3 intro paragraphs.\n\n## Quick Answer\n\n- Point one\n- Point two\n\n## First section\n\nText…\n\n## FAQs\n\n### A question?\n\nThe answer."}
              aria-label="Article content (Markdown)"
            />
            <details className="bt-cheat">
              <summary>Formatting cheat-sheet</summary>
              <table className="t">
                <tbody>
                  {CHEATSHEET.map(([a, b]) => (
                    <tr key={a}><td><code>{a}</code></td><td>{b}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="help">No HTML. Links work for https://…, /internal-pages, #sections, mailto: and tel:. Aim for 1,200–2,500 words.</p>
            </details>
            <div>
              <label className="f" htmlFor="prt">Read time (leave empty to calculate)</label>
              <input id="prt" type="text" maxLength={30} placeholder={readTimeOf(words)} value={p.customReadTime} onChange={(e) => set("customReadTime", e.target.value)} />
            </div>
          </Section>

          <Section title="Tags">
            <TagInput tags={p.tags} onChange={(t) => set("tags", t)} />
          </Section>

          <Section title="SEO">
            <div>
              <label className="f" htmlFor="smt">Meta title</label>
              <input id="smt" type="text" maxLength={120} value={p.metaTitle} placeholder={p.title} onChange={(e) => set("metaTitle", e.target.value)} />
              <Counter n={seoTitle.length} min={30} max={60} />
            </div>
            <div>
              <label className="f" htmlFor="smd">Meta description</label>
              <textarea id="smd" rows={3} maxLength={300} value={p.metaDescription} placeholder={p.excerpt} onChange={(e) => set("metaDescription", e.target.value)} />
              <Counter n={seoDesc.length} min={155} max={160} />
            </div>
            <div className="bt-serp" aria-label="Google preview">
              <span className="u">{urlPreview}</span>
              <span className="t">{seoTitle || "Article title"}</span>
              <span className="d">{seoDesc || "The meta description appears here."}</span>
            </div>
            <div className="fields-2">
              <div>
                <label className="f" htmlFor="scu">Canonical URL (optional)</label>
                <input id="scu" type="url" value={p.canonicalUrl} placeholder="Automatic" onChange={(e) => set("canonicalUrl", e.target.value)} />
              </div>
              <div>
                <label className="f" htmlFor="sog">Social share image URL (optional)</label>
                <input id="sog" type="url" value={p.ogImage} placeholder="Uses the cover image" onChange={(e) => set("ogImage", e.target.value)} />
              </div>
            </div>
            <div>
              <label className="f" htmlFor="sst">Schema type</label>
              <select id="sst" value={p.schemaType} onChange={(e) => set("schemaType", e.target.value as SchemaType)}>
                {(Object.keys(SCHEMA_HELP) as SchemaType[]).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <p className="help">{SCHEMA_HELP[p.schemaType]}</p>
            </div>
          </Section>

          <Section title="Extra FAQs" open={p.faqs.length > 0} note="Optional; added after the FAQs in the content">
            {p.faqs.map((f, i) => (
              <div key={i} className="bt-faq-ed">
                <input type="text" placeholder="Question" value={f.question} onChange={(e) => set("faqs", p.faqs.map((x, j) => (j === i ? { ...x, question: e.target.value } : x)))} aria-label={`Question ${i + 1}`} />
                <textarea rows={3} placeholder="Answer" value={f.answer} onChange={(e) => set("faqs", p.faqs.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x)))} aria-label={`Answer ${i + 1}`} />
                <button type="button" className="btn sm danger" onClick={() => set("faqs", p.faqs.filter((_, j) => j !== i))}>Remove</button>
              </div>
            ))}
            <button type="button" className="btn sm" style={{ alignSelf: "flex-start" }} onClick={() => set("faqs", [...p.faqs, { question: "", answer: "" }])}>+ FAQ</button>
          </Section>

          <Section title="Comparison tables" open={p.comparisonTables.length > 0} note="Optional; shown after the sections">
            <TablesEditor tables={p.comparisonTables} onChange={(t) => set("comparisonTables", t)} />
          </Section>

          <Section title="End-of-article call to action" open={!!p.ctaTitle}>
            <div>
              <label className="f" htmlFor="ct">Heading</label>
              <input id="ct" type="text" maxLength={120} value={p.ctaTitle} placeholder="Planning a restaurant?" onChange={(e) => set("ctaTitle", e.target.value)} />
            </div>
            <div>
              <label className="f" htmlFor="cd">Description</label>
              <textarea id="cd" rows={2} maxLength={300} value={p.ctaDescription} onChange={(e) => set("ctaDescription", e.target.value)} />
            </div>
            <div className="fields-2">
              <div>
                <label className="f" htmlFor="cbt">Button text</label>
                <input id="cbt" type="text" maxLength={40} value={p.ctaButtonText} placeholder="Talk to us →" onChange={(e) => set("ctaButtonText", e.target.value)} />
              </div>
              <div>
                <label className="f" htmlFor="cbu">Button link</label>
                <input id="cbu" type="text" value={p.ctaButtonUrl} placeholder="/contact" onChange={(e) => set("ctaButtonUrl", e.target.value)} />
              </div>
            </div>
          </Section>
        </div>

        <aside className="bt-editor-side">
          <Section title="Publishing">
            <div>
              <label className="f" htmlFor="ppa">Publish date (India time)</label>
              <input id="ppa" type="datetime-local" value={p.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} />
              <p className="help">A future date schedules the article.</p>
            </div>
            <Switch checked={p.isPublished} onChange={(v) => set("isPublished", v)} label="Published" />
            <Switch checked={p.isFeatured} onChange={(v) => set("isFeatured", v)} label="Featured" />
            <div>
              <label className="f" htmlFor="pan">Author name</label>
              <input id="pan" type="text" maxLength={100} value={p.authorName} onChange={(e) => set("authorName", e.target.value)} />
            </div>
            <div>
              <label className="f" htmlFor="pat">Author title</label>
              <input id="pat" type="text" maxLength={100} value={p.authorTitle} placeholder="Founder & Chef" onChange={(e) => set("authorTitle", e.target.value)} />
            </div>
            <div>
              <label className="f" htmlFor="pav">Author photo URL</label>
              <input id="pav" type="url" value={p.authorAvatar} onChange={(e) => set("authorAvatar", e.target.value)} />
            </div>
            <div>
              <label className="f" htmlFor="pau">Author page URL</label>
              <input id="pau" type="text" value={p.authorUrl} placeholder="/about-us" onChange={(e) => set("authorUrl", e.target.value)} />
            </div>
            <div className="fields-2">
              <div>
                <label className="f" htmlFor="ploc">Location</label>
                <input id="ploc" type="text" maxLength={100} value={p.location} onChange={(e) => set("location", e.target.value)} />
              </div>
              <div>
                <label className="f" htmlFor="ppub">Publisher</label>
                <input id="ppub" type="text" maxLength={100} value={p.publisherName} onChange={(e) => set("publisherName", e.target.value)} />
              </div>
            </div>
          </Section>
          <Section title="Options">
            <Switch checked={p.showSidebarForm} onChange={(v) => set("showSidebarForm", v)} label="Show the Enquire Now form beside this article" />
          </Section>
        </aside>
      </div>

      <div className="adm-savebar bt-actions">
        <Link className="btn" href="/admin/blogs" onClick={back}>← Back</Link>
        <span className={`msg${dirty ? " dirty" : ""}`}>{saving ? "Saving…" : dirty ? "Unsaved changes" : id ? "All changes saved" : ""}</span>
        <button type="button" className="btn" onClick={preview} disabled={saving}>Preview ↗</button>
        <button type="button" className="btn" onClick={() => save(false)} disabled={saving}>
          {p.isPublished && id ? "Unpublish & save draft" : "Save draft"}
        </button>
        <button type="button" className="btn p" onClick={() => save(true)} disabled={saving}>
          {p.isPublished && id ? "Update" : "Publish"}
        </button>
      </div>
      <Toasts />
    </>
  );
}
