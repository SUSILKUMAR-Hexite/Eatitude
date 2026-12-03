"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteCategory, saveCategory } from "../actions";

type Cat = { id: number; name: string; slug: string; posts: number };

export function CategoriesEditor({ initial }: { initial: Cat[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<{ id: number; name: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const act = async (fn: () => Promise<{ ok: boolean; error?: string }>) => {
    setBusy(true);
    const r = await fn();
    setBusy(false);
    if (!r.ok) alert((r as { error: string }).error);
    else router.refresh();
    return r.ok;
  };

  return (
    <div className="adm-card">
      <form
        className="row"
        onSubmit={async (e) => {
          e.preventDefault();
          if (await act(() => saveCategory({ name }))) setName("");
        }}
      >
        <input type="text" className="grow" style={{ flex: 1 }} placeholder="New category name" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn p" disabled={busy || !name.trim()}>Add category</button>
      </form>
      <div className="tbl-wrap" style={{ marginTop: 16 }}>
        <table className="t">
          <thead><tr><th>Name</th><th>Slug</th><th>Posts</th><th /></tr></thead>
          <tbody>
            {initial.map((c) => (
              <tr key={c.id}>
                <td>
                  {editing?.id === c.id ? (
                    <input type="text" autoFocus value={editing.name} onChange={(e) => setEditing({ id: c.id, name: e.target.value })} />
                  ) : (
                    <b>{c.name}</b>
                  )}
                </td>
                <td className="muted sm">{c.slug}</td>
                <td>{c.posts}</td>
                <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  {editing?.id === c.id ? (
                    <>
                      <button className="btn sm p" disabled={busy} onClick={async () => (await act(() => saveCategory({ id: c.id, name: editing.name }))) && setEditing(null)}>Save</button>{" "}
                      <button className="btn sm" onClick={() => setEditing(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button className="btn sm" onClick={() => setEditing({ id: c.id, name: c.name })}>Rename</button>{" "}
                      <button
                        className="btn sm danger"
                        disabled={busy}
                        onClick={() => confirm(`Delete “${c.name}”?${c.posts ? ` It is removed from ${c.posts} post(s).` : ""}`) && act(() => deleteCategory(c.id))}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
