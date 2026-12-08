"use client";

import { useState } from "react";
import { saveNotifyEmails, sendTestEmail } from "../actions";

export function SettingsForm({ initial, smtp }: { initial: string[]; smtp: boolean }) {
  const [emails, setEmails] = useState<string[]>(initial.length ? initial : [""]);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const dirty = JSON.stringify(emails.filter(Boolean)) !== JSON.stringify(initial);

  return (
    <div className="adm-card">
      <h2>Lead notification emails</h2>
      <p className="sub">Every contact enquiry and job application is emailed to these addresses (one email, all recipients). Up to 10.</p>
      <div className="fields" style={{ gap: 10, maxWidth: 520 }}>
        {emails.map((e, i) => (
          <div className="row" key={i} style={{ flexWrap: "nowrap" }}>
            <input
              type="email"
              value={e}
              placeholder="name@eatitude.com"
              aria-label={`Email ${i + 1}`}
              onChange={(ev) => setEmails((l) => l.map((x, j) => (j === i ? ev.target.value : x)))}
            />
            <button type="button" className="btn icon sm danger" title="Remove" onClick={() => setEmails((l) => (l.length > 1 ? l.filter((_, j) => j !== i) : [""]))}>✕</button>
          </div>
        ))}
        {emails.length < 10 && (
          <button type="button" className="btn sm" style={{ justifySelf: "start" }} onClick={() => setEmails((l) => [...l, ""])}>+ Add email</button>
        )}
      </div>
      {msg && <p className="sm" style={{ color: msg.ok ? "#7ee2a8" : "#ff9b95" }}>{msg.text}</p>}
      <div className="row" style={{ marginTop: 16 }}>
        <button
          type="button"
          className="btn p"
          disabled={busy || !dirty}
          onClick={async () => {
            setBusy(true);
            const r = await saveNotifyEmails(emails);
            setBusy(false);
            setMsg(r.ok ? { text: "Saved.", ok: true } : { text: r.error, ok: false });
          }}
        >
          Save emails
        </button>
        <button
          type="button"
          className="btn"
          disabled={busy || !smtp || dirty}
          title={!smtp ? "SMTP is not configured on the server" : dirty ? "Save first" : ""}
          onClick={async () => {
            setBusy(true);
            const r = await sendTestEmail();
            setBusy(false);
            setMsg(r.ok ? { text: "Test email sent. Check the inboxes (and spam folders).", ok: true } : { text: r.error, ok: false });
          }}
        >
          Send test email
        </button>
      </div>
    </div>
  );
}
