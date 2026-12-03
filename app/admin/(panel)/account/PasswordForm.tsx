"use client";

import { useState } from "react";
import { changePassword } from "../actions";

export function PasswordForm() {
  const [cur, setCur] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="adm-card fields"
      style={{ maxWidth: 520 }}
      onSubmit={async (e) => {
        e.preventDefault();
        if (next !== again) return setMsg({ text: "The new passwords don't match.", ok: false });
        setBusy(true);
        const r = await changePassword(cur, next);
        setBusy(false);
        if (r.ok) {
          setCur("");
          setNext("");
          setAgain("");
          setMsg({ text: "Password changed.", ok: true });
        } else setMsg({ text: r.error, ok: false });
      }}
    >
      <div><label className="f" htmlFor="pc">Current password</label><input id="pc" type="password" autoComplete="current-password" required value={cur} onChange={(e) => setCur(e.target.value)} /></div>
      <div><label className="f" htmlFor="pn">New password</label><input id="pn" type="password" autoComplete="new-password" minLength={10} required value={next} onChange={(e) => setNext(e.target.value)} /><div className="help">At least 10 characters. A short sentence works well.</div></div>
      <div><label className="f" htmlFor="pa">New password again</label><input id="pa" type="password" autoComplete="new-password" required value={again} onChange={(e) => setAgain(e.target.value)} /></div>
      {msg && <p className="sm" style={{ margin: 0, color: msg.ok ? "#7ee2a8" : "#ff9b95" }}>{msg.text}</p>}
      <div><button className="btn p" disabled={busy}>Change password</button></div>
    </form>
  );
}
