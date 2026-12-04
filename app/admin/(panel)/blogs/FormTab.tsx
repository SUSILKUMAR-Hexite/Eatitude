"use client";

import { useEffect, useState } from "react";
import { DEFAULT_FORM, type EnquiryForm as Form } from "@/lib/blog/cms";
import { EnquiryForm } from "@/components/blog/EnquiryForm";
import "@/components/blog/blog.css";
import { useUnsaved } from "../ui";
import { api, Switch, toast } from "./kit";

const TEXTS: { key: keyof Form; label: string; max: number; area?: boolean }[] = [
  { key: "title", label: "Title", max: 60 },
  { key: "subtitle", label: "Subtitle (optional)", max: 200, area: true },
  { key: "buttonText", label: "Button text", max: 40 },
  { key: "interestLabel", label: "Interest question label", max: 60 },
  { key: "successTitle", label: "Success title", max: 60 },
  { key: "successMessage", label: "Success message", max: 300, area: true },
];

export function FormTab({ isAdmin }: { isAdmin: boolean }) {
  const [form, setForm] = useState<Form | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newOption, setNewOption] = useState("");
  useUnsaved(dirty);

  useEffect(() => {
    api<{ form: Form }>("/api/admin/blog-enquiry-form")
      .then((r) => setForm(r.form))
      .catch((e) => {
        toast(e.message, "bad");
        setForm(DEFAULT_FORM);
      });
  }, []);

  if (!form) return <p className="muted">Loading…</p>;

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm({ ...form, [k]: v });
    setDirty(true);
  };
  const opts = form.interestOptions;
  const setOpts = (o: string[]) => set("interestOptions", o);
  const addOption = () => {
    const s = newOption.trim();
    if (!s) return;
    if (opts.some((o) => o.toLowerCase() === s.toLowerCase())) return toast("That option is already in the list", "bad");
    if (opts.length >= 30) return toast("Up to 30 options", "bad");
    setOpts([...opts, s.slice(0, 80)]);
    setNewOption("");
  };
  const moveOpt = (i: number, by: number) => {
    const n = [...opts];
    const [x] = n.splice(i, 1);
    n.splice(i + by, 0, x);
    setOpts(n);
  };

  const save = async () => {
    setSaving(true);
    try {
      const r = await api<{ form: Form }>("/api/admin/blog-enquiry-form", { method: "PUT", body: form });
      setForm(r.form); // what the server stored (trimmed / capped)
      setDirty(false);
      toast("Form saved. It is live beside every article.");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed", "bad");
    }
    setSaving(false);
  };

  return (
    <div className="bt-form-grid">
      <div className="adm-card">
        <h2>Settings</h2>
        {!isAdmin && <p className="notice">Only admins can change the form.</p>}
        <fieldset disabled={!isAdmin} className="fields" style={{ border: 0, padding: 0, margin: "14px 0 0" }}>
          <Switch checked={form.enabled} onChange={(v) => set("enabled", v)} label="Show the form beside articles" />
          {TEXTS.map((t) => (
            <div key={t.key}>
              <label className="f" htmlFor={`ef-${t.key}`}>{t.label}</label>
              {t.area ? (
                <textarea id={`ef-${t.key}`} rows={2} maxLength={t.max} value={String(form[t.key])} onChange={(e) => set(t.key, e.target.value as never)} />
              ) : (
                <input id={`ef-${t.key}`} type="text" maxLength={t.max} value={String(form[t.key])} onChange={(e) => set(t.key, e.target.value as never)} />
              )}
              <span className="bt-count">{String(form[t.key]).length} / {t.max}</span>
            </div>
          ))}
          <Switch checked={form.showInterest} onChange={(v) => set("showInterest", v)} label="Ask what they are interested in" />
          <div>
            <label className="f">Interest options ({opts.length}/30)</label>
            <ul className="bt-opts">
              {opts.map((o, i) => (
                <li key={`${o}-${i}`}>
                  <input
                    type="text"
                    maxLength={80}
                    value={o}
                    aria-label={`Option ${i + 1}`}
                    onChange={(e) => setOpts(opts.map((x, j) => (j === i ? e.target.value : x)))}
                  />
                  <button type="button" className="btn sm icon" onClick={() => moveOpt(i, -1)} disabled={i === 0} aria-label="Move up">↑</button>
                  <button type="button" className="btn sm icon" onClick={() => moveOpt(i, 1)} disabled={i === opts.length - 1} aria-label="Move down">↓</button>
                  <button type="button" className="btn sm danger" onClick={() => setOpts(opts.filter((_, j) => j !== i))} aria-label={`Remove ${o}`}>×</button>
                </li>
              ))}
            </ul>
            <div className="row" style={{ gap: 8, marginTop: 8 }}>
              <input
                type="text"
                maxLength={80}
                placeholder="Add an option…"
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addOption();
                  }
                }}
              />
              <button type="button" className="btn sm" onClick={addOption}>Add</button>
            </div>
            {form.showInterest && opts.length === 0 && <p className="help">With no options the question is hidden.</p>}
          </div>
        </fieldset>
        {isAdmin && (
          <div className="row" style={{ marginTop: 18, gap: 10 }}>
            <button type="button" className="btn p" onClick={save} disabled={saving || !dirty}>
              {saving ? "Saving…" : "Save form"}
            </button>
            {dirty && <span className="muted sm">Unsaved changes</span>}
          </div>
        )}
      </div>

      <div className="bt-preview">
        <p className="muted sm" style={{ marginBottom: 10 }}>Live preview (nothing is sent)</p>
        {form.enabled ? (
          <div className="bt-preview-site">
            <EnquiryForm form={{ ...form, showInterest: form.showInterest && opts.some((o) => o.trim()) , interestOptions: opts.map((o) => o.trim()).filter(Boolean) }} preview blogSlug="preview" />
          </div>
        ) : (
          <div className="empty">The form is switched off, so it is hidden on every article.</div>
        )}
      </div>
    </div>
  );
}
