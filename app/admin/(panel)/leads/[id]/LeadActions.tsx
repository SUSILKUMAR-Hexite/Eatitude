"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteLead, updateLead } from "../../actions";

export function LeadActions({ id, status, notes, canDelete }: { id: number; status: string; notes: string; canDelete: boolean }) {
  const router = useRouter();
  const [s, setS] = useState(status);
  const [n, setN] = useState(notes);
  const [msg, setMsg] = useState("");
  const dirty = s !== status || n !== notes;
  return (
    <div className="adm-card fields">
      <h2>Follow-up</h2>
      <div>
        <label className="f" htmlFor="ls">Status</label>
        <select id="ls" value={s} onChange={(e) => setS(e.target.value)}>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
          <option value="spam">Spam</option>
        </select>
      </div>
      <div>
        <label className="f" htmlFor="ln">Notes (only visible in admin)</label>
        <textarea id="ln" value={n} onChange={(e) => setN(e.target.value)} placeholder="Called on…, sent proposal…" />
      </div>
      {msg && <div className="sm" style={{ color: msg === "Saved" ? "#7ee2a8" : "#ff9b95" }}>{msg}</div>}
      <div className="row">
        <button
          type="button"
          className="btn p sm"
          disabled={!dirty}
          onClick={async () => {
            const r = await updateLead(id, s, n);
            setMsg(r.ok ? "Saved" : r.error);
            if (r.ok) router.refresh();
          }}
        >
          Save
        </button>
        {canDelete && (
          <button
            type="button"
            className="btn sm danger"
            onClick={async () => {
              if (!confirm("Delete this lead and its files permanently?")) return;
              const r = await deleteLead(id);
              if (r.ok) router.push("/admin/leads");
              else setMsg(r.error);
            }}
          >
            Delete lead
          </button>
        )}
      </div>
    </div>
  );
}
