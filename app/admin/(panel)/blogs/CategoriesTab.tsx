"use client";

import { useCallback, useEffect, useState } from "react";
import { slugify, type CategoryWithCounts } from "@/lib/blog/cms";
import { Modal } from "../ui";
import { api, Counter, ImageInput, Switch, toast } from "./kit";

type Draft = { id?: string; name: string; slug: string; description: string; image: string; imageAlt: string; isActive: boolean };
const EMPTY: Draft = { name: "", slug: "", description: "", image: "", imageAlt: "", isActive: true };

export function CategoriesTab({ isAdmin }: { isAdmin: boolean }) {
  const [cats, setCats] = useState<CategoryWithCounts[] | null>(null);
  const [edit, setEdit] = useState<Draft | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [del, setDel] = useState<{ cat: CategoryWithCounts; moveTo: string } | null>(null);

  const load = useCallback(async () => {
    try {
      setCats((await api<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories")).categories);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Could not load categories", "bad");
      setCats([]);
    }
  }, []);
  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  const save = async () => {
    if (!edit) return;
    setSaving(true);
    try {
      const body = { ...edit, slug: slugTouched ? edit.slug : "" };
      if (edit.id) await api(`/api/admin/blog-categories/${edit.id}`, { method: "PUT", body });
      else await api("/api/admin/blog-categories", { method: "POST", body });
      toast(edit.id ? "Category saved" : "Category added");
      setEdit(null);
      await load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "bad");
    }
    setSaving(false);
  };

  const patch = async (c: CategoryWithCounts, body: Partial<Draft>) => {
    try {
      await api(`/api/admin/blog-categories/${c.id}`, { method: "PUT", body: { ...c, ...body } });
      await load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "bad");
    }
  };

  const move = async (i: number, by: number) => {
    if (!cats) return;
    const next = [...cats];
    const [c] = next.splice(i, 1);
    next.splice(i + by, 0, c);
    setCats(next);
    try {
      setCats((await api<{ categories: CategoryWithCounts[] }>("/api/admin/blog-categories/order", { method: "PUT", body: { ids: next.map((x) => x.id) } })).categories);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "bad");
      await load();
    }
  };

  const confirmDelete = async () => {
    if (!del) return;
    try {
      const q = del.cat.postCount > 0 ? `?moveTo=${encodeURIComponent(del.moveTo)}` : "";
      await api(`/api/admin/blog-categories/${del.cat.id}${q}`, { method: "DELETE" });
      toast(`Deleted "${del.cat.name}"`);
      setDel(null);
      await load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "bad");
    }
  };

  const open = (c?: CategoryWithCounts) => {
    setSlugTouched(!!c);
    setEdit(c ? { id: c.id, name: c.name, slug: c.slug, description: c.description, image: c.image, imageAlt: c.imageAlt, isActive: c.isActive } : { ...EMPTY });
  };

  return (
    <div className="adm-card">
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 14 }}>
        <h2 style={{ margin: 0 }}>Categories</h2>
        {isAdmin && <button type="button" className="btn p sm" onClick={() => open()}>+ Add category</button>}
      </div>
      {!isAdmin && <p className="notice">Only admins can change categories. You can still pick or type a category when writing an article.</p>}

      {cats === null ? (
        <p className="muted">Loading…</p>
      ) : cats.length === 0 ? (
        <div className="empty">No categories yet.</div>
      ) : (
        <ul className="bt-cats">
          {cats.map((c, i) => (
            <li key={c.id} className={c.isActive ? "" : "off"}>
              <span className="bt-cat-img">
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image} alt="" />
                ) : (
                  <span aria-hidden>—</span>
                )}
              </span>
              <span className="bt-cat-main">
                <b>{c.name}</b>
                <a className="link sm" href={`/blogs/${c.slug}`} target="_blank" rel="noopener">/blogs/{c.slug} ↗</a>
                <span className="muted sm">
                  {c.publishedCount} published / {c.postCount} total
                  {c.isActive && c.publishedCount === 0 ? " · hidden on the website until it has a published article" : ""}
                </span>
              </span>
              {isAdmin && (
                <span className="bt-cat-actions">
                  <Switch checked={c.isActive} onChange={(v) => patch(c, { isActive: v })} label={<span className="sr-only">Active</span>} />
                  <button type="button" className="btn sm icon" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${c.name} up`}>↑</button>
                  <button type="button" className="btn sm icon" onClick={() => move(i, 1)} disabled={i === cats.length - 1} aria-label={`Move ${c.name} down`}>↓</button>
                  <button type="button" className="btn sm" onClick={() => open(c)}>Edit</button>
                  <button type="button" className="btn sm danger" onClick={() => setDel({ cat: c, moveTo: cats.find((x) => x.id !== c.id)?.id ?? "" })}>Delete</button>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="help" style={{ marginTop: 14 }}>
        Categories that articles already use appear here automatically. Renaming one renames it on its articles. A category shows on the blog
        once it is active and has at least one published article.
      </p>

      {edit && (
        <Modal
          title={edit.id ? `Edit "${edit.name}"` : "Add category"}
          onClose={() => setEdit(null)}
          actions={
            <button type="button" className="btn p sm" onClick={save} disabled={saving || !edit.name.trim()}>
              {saving ? "Saving…" : "Save"}
            </button>
          }
        >
          <div className="fields">
            <div>
              <label className="f" htmlFor="cat-name">Name *</label>
              <input
                id="cat-name"
                type="text"
                maxLength={60}
                value={edit.name}
                onChange={(e) => setEdit({ ...edit, name: e.target.value, slug: slugTouched ? edit.slug : slugify(e.target.value) })}
              />
            </div>
            <div>
              <label className="f" htmlFor="cat-slug">Page address</label>
              <div className="bt-prefix">
                <span>/blogs/</span>
                <input
                  id="cat-slug"
                  type="text"
                  value={edit.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setEdit({ ...edit, slug: e.target.value });
                  }}
                  onBlur={() => edit.slug && setEdit({ ...edit, slug: slugify(edit.slug) })}
                />
              </div>
            </div>
            <div>
              <label className="f" htmlFor="cat-desc">Description</label>
              <textarea id="cat-desc" rows={3} maxLength={240} value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} />
              <Counter n={edit.description.length} max={240} hardMax={240} />
            </div>
            <div>
              <label className="f">Image (4:3)</label>
              <ImageInput
                url={edit.image}
                alt={edit.imageAlt}
                aspect={4 / 3}
                outWidth={1200}
                onChange={(v) => setEdit({ ...edit, image: v.url, imageAlt: v.alt })}
              />
            </div>
            <Switch checked={edit.isActive} onChange={(v) => setEdit({ ...edit, isActive: v })} label="Active (shown on the blog)" />
          </div>
        </Modal>
      )}

      {del && (
        <Modal
          title={`Delete "${del.cat.name}"?`}
          onClose={() => setDel(null)}
          actions={
            <button type="button" className="btn danger sm" onClick={confirmDelete} disabled={del.cat.postCount > 0 && !del.moveTo}>
              Delete
            </button>
          }
        >
          {del.cat.postCount > 0 ? (
            <>
              <p>
                It has {del.cat.postCount} article{del.cat.postCount === 1 ? "" : "s"}. Move {del.cat.postCount === 1 ? "it" : "them"} to:
              </p>
              <label className="f" htmlFor="move-to">Move its {del.cat.postCount} articles to… *</label>
              <select id="move-to" value={del.moveTo} onChange={(e) => setDel({ ...del, moveTo: e.target.value })} required>
                <option value="">Choose a category</option>
                {(cats ?? [])
                  .filter((c) => c.id !== del.cat.id)
                  .map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
              </select>
            </>
          ) : (
            <p>It has no articles. This cannot be undone.</p>
          )}
        </Modal>
      )}
    </div>
  );
}
