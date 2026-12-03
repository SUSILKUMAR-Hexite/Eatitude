"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteUser, saveUser } from "../actions";
import { Modal } from "../ui";
import { timeAgo } from "../format";

const timeAgoSafe = (d: string | null) => (d ? timeAgo(d) : "Never");

type U = { id: number; email: string; name: string; role: "admin" | "editor"; active: boolean; last_login: string | null };
type Draft = { id?: number; email: string; name: string; role: "admin" | "editor"; active: boolean; password: string };

export function UsersEditor({ me, users }: { me: number; users: U[] }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <>
      <div className="row" style={{ justifyContent: "flex-end", marginBottom: 14 }}>
        <button className="btn p" onClick={() => (setErr(""), setDraft({ email: "", name: "", role: "editor", active: true, password: "" }))}>+ Add user</button>
      </div>
      <div className="adm-card" style={{ padding: 0 }}>
        <div className="tbl-wrap">
          <table className="t">
            <thead><tr><th>User</th><th>Role</th><th>Status</th><th>Last sign-in</th><th /></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><b>{u.name || u.email}</b>{u.id === me && <span className="chip brand" style={{ marginLeft: 8 }}>You</span>}<div className="muted sm">{u.email}</div></td>
                  <td><span className={`chip ${u.role === "admin" ? "brand" : ""}`}>{u.role}</span></td>
                  <td>{u.active ? <span className="chip ok">Active</span> : <span className="chip bad">Disabled</span>}</td>
                  <td className="muted sm">{timeAgoSafe(u.last_login)}</td>
                  <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                    <button className="btn sm" onClick={() => (setErr(""), setDraft({ ...u, password: "" }))}>Edit</button>{" "}
                    {u.id !== me && (
                      <button
                        className="btn sm danger"
                        onClick={async () => {
                          if (!confirm(`Delete ${u.email}?`)) return;
                          const r = await deleteUser(u.id);
                          if (r.ok) router.refresh();
                          else alert(r.error);
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {draft && (
        <Modal title={draft.id ? "Edit user" : "Add user"} onClose={() => setDraft(null)}>
          <form
            className="fields"
            style={{ maxWidth: 520 }}
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              const r = await saveUser({ ...draft, password: draft.password || undefined });
              setBusy(false);
              if (r.ok) {
                setDraft(null);
                router.refresh();
              } else setErr(r.error);
            }}
          >
            <div><label className="f" htmlFor="ue">Email</label><input id="ue" type="email" required value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></div>
            <div><label className="f" htmlFor="un">Name</label><input id="un" type="text" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></div>
            <div>
              <label className="f" htmlFor="ur">Role</label>
              <select id="ur" value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value as Draft["role"] })}>
                <option value="editor">Editor: content, blog, media, leads</option>
                <option value="admin">Admin: everything, including users and settings</option>
              </select>
            </div>
            <div>
              <label className="f" htmlFor="up">{draft.id ? "New password (leave empty to keep)" : "Password"}</label>
              <input id="up" type="password" autoComplete="new-password" minLength={10} required={!draft.id} value={draft.password} onChange={(e) => setDraft({ ...draft, password: e.target.value })} />
              <div className="help">At least 10 characters. Share it privately; they can change it in “My password”.</div>
            </div>
            <label className="row" style={{ gap: 8 }}>
              <input type="checkbox" checked={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.checked })} /> Active (can sign in)
            </label>
            {err && <p className="sm" style={{ color: "#ff9b95", margin: 0 }}>{err}</p>}
            <div className="row"><button className="btn p" disabled={busy}>{draft.id ? "Save user" : "Create user"}</button></div>
          </form>
        </Modal>
      )}
    </>
  );
}
