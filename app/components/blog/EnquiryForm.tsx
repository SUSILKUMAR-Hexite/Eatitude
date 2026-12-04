"use client";

import { useId, useState } from "react";
import { EMAIL_RE, phoneOk, type EnquiryForm as Form } from "@/lib/blog/cms";

type Errors = Partial<Record<"name" | "email" | "phone", string>>;

/**
 * "Enquire Now" lead form shown beside articles. `preview` (admin): validates
 * and shows the success state but sends nothing.
 */
export function EnquiryForm({ form, blogSlug, className = "", preview = false }: { form: Form | null; blogSlug?: string; className?: string; preview?: boolean }) {
  const uid = useId();
  const options = form?.interestOptions ?? [];
  const showInterest = !!form?.showInterest && options.length > 0;
  const [v, setV] = useState({ name: "", email: "", phone: "", interest: options[0] ?? "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState("");

  // Stays valid when the admin edits the options in the live preview.
  const interest = options.includes(v.interest) ? v.interest : options[0] ?? "";

  if (!form?.enabled) return null;

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setV((x) => ({ ...x, [k]: e.target.value }));
    if (k in errors) setErrors((x) => ({ ...x, [k]: undefined }));
    setFailure("");
  };

  const validate = () => {
    const e: Errors = {};
    if (!v.name.trim()) e.name = "Enter your name";
    if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address";
    if (!phoneOk(v.phone)) e.phone = "Enter a valid phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending" || !validate()) return;
    if (preview) {
      setState("done");
      return;
    }
    setState("sending");
    setFailure("");
    try {
      const res = await fetch("/api/public/blogs/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name.trim(),
          email: v.email.trim(),
          phone: v.phone,
          courseOfInterest: showInterest ? interest : undefined,
          blogSlug,
          website: v.website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "");
      setState("done");
    } catch (err) {
      setFailure((err instanceof Error && err.message) || "We couldn't send your enquiry. Please try again.");
      setState("idle");
    }
  };

  const field = (k: "name" | "email" | "phone") => ({
    id: `${uid}-${k}`,
    value: v[k],
    onChange: set(k),
    "aria-invalid": !!errors[k] || undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });
  const err = (k: "name" | "email" | "phone") =>
    errors[k] ? (
      <span id={`${uid}-${k}-err`} className="bl-form-err">
        {errors[k]}
      </span>
    ) : null;

  return (
    <section className={`bl-form ${className}`} aria-labelledby={`${uid}-title`}>
      <header className="bl-form-head">
        <h2 id={`${uid}-title`}>{form.title}</h2>
        {form.subtitle && <p>{form.subtitle}</p>}
      </header>
      {state === "done" ? (
        <div className="bl-form-done" role="status">
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3>{form.successTitle}</h3>
          <p>{form.successMessage}</p>
          {preview && (
            <button type="button" className="bl-form-again" onClick={() => setState("idle")}>
              Show the form again
            </button>
          )}
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="bl-form-body">
          <div className="bl-field">
            <label htmlFor={`${uid}-name`}>Name<span aria-hidden> *</span></label>
            <input type="text" autoComplete="name" required maxLength={100} {...field("name")} />
            {err("name")}
          </div>
          <div className="bl-field">
            <label htmlFor={`${uid}-email`}>Email<span aria-hidden> *</span></label>
            <input type="email" autoComplete="email" required maxLength={200} {...field("email")} />
            {err("email")}
          </div>
          <div className="bl-field">
            <label htmlFor={`${uid}-phone`}>Phone<span aria-hidden> *</span></label>
            <div className="bl-phone">
              <span aria-hidden>+91</span>
              <input type="tel" inputMode="tel" autoComplete="tel-national" required maxLength={20} {...field("phone")} />
            </div>
            {err("phone")}
          </div>
          {showInterest && (
            <div className="bl-field">
              <label htmlFor={`${uid}-interest`}>{form.interestLabel}</label>
              <select id={`${uid}-interest`} value={interest} onChange={set("interest")}>
                {options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          )}
          {/* Honeypot: hidden from people, filled in by bots. */}
          <div className="bl-hp" aria-hidden>
            <label htmlFor={`${uid}-website`}>Website</label>
            <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
          </div>
          {failure && (
            <p className="bl-form-fail" role="alert">
              {failure}
            </p>
          )}
          <button type="submit" className="bl-form-btn" disabled={state === "sending"} aria-busy={state === "sending"}>
            {state === "sending" ? "Sending…" : form.buttonText}
          </button>
        </form>
      )}
    </section>
  );
}
