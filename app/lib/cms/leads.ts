import "server-only";
import { after } from "next/server";
import { query, one } from "./db";
import { getSetting } from "./content";
import { putFile, newKey } from "./storage";
import { escapeHtml, sendMail } from "./mail";

/**
 * Form submissions ("leads"): verify the Turnstile token, store the lead and
 * any uploaded files, then email it to the notification addresses
 * (Admin → Settings). The lead is saved even if the email fails, so nothing
 * is lost; the failure shows in Admin → Leads.
 */
export type LeadType = "contact" | "career" | "blog";

const LABELS: Record<string, string> = {
  "client-name": "Name",
  "client-email": "Email",
  "client-phone": "Phone",
  "client-country": "Country",
  "client-state": "State",
  "client-city": "City",
  "client-business": "Business name",
  "client-fb": "Food & beverage business type",
  "client-service": "Service required",
  "client-source": "How did you hear about us?",
  "client-requirement": "Requirement",
  "client-firstname": "First name",
  "client-lastname": "Last name",
  "client-dob": "Date of birth",
  "client-age": "Age",
  "client-father-name": "Father's name",
  "client-marital-status": "Marital status",
  "client-communication": "Address for communication",
  "client-blood-group": "Blood group",
  "client-location": "Current location",
  "client-experience": "Total years of experience",
  "client-work": "Wants to work in mainstream F&B",
  "client-applied-for": "Post applied for",
  "client-working-at": "Currently working at",
  "client-department": "Current department",
  "client-designation": "Current designation",
  "client-current-experience": "Experience at current workplace",
  "client-joining-date": "Probable joining date",
  "client-current-salary": "Current salary",
  "client-expected-salary": "Expected salary",
  "client-want": "Looking for",
  "client-education": "Education",
  "client-institution": "Institution",
  "client-recent-photo": "Recent photo",
  "client-salary-slip": "Salary slip",
  "client-appointment-letter": "Appointment letter",
  "client-reference-name": "Reference name",
  "client-reference-number": "Reference phone",
  "client-reference-designation": "Reference designation",
  "client-interest": "Interested in",
  "blog-slug": "Blog article",
  source: "Source",
};
export const labelOf = (name: string) =>
  LABELS[name] ?? name.replace(/^client-/, "").replace(/[-_]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());

const SYSTEM_FIELDS = new Set(["token", "formId", "hash", "_wpcf7_unit_tag"]);
const MAX_FILE = 5 * 1024 * 1024;
const FILE_TYPES = /^(image\/(jpeg|png|webp|gif|heic|heif)|application\/pdf)$/;

async function verifyTurnstile(token: string | null, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return process.env.NODE_ENV !== "production"; // required in production
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
  });
  return !!(await res.json().catch(() => null))?.success;
}

export async function handleLead(type: LeadType, req: Request): Promise<Response> {
  const form = await req.formData().catch(() => null);
  if (!form) return Response.json({ success: false }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  if (!(await verifyTurnstile(form.get("token") as string | null, ip))) {
    return Response.json({ success: false, error: "Verification failed" }, { status: 400 });
  }

  const data: Record<string, string> = {};
  const uploads: { field: string; file: File }[] = [];
  for (const [name, value] of form.entries()) {
    if (SYSTEM_FIELDS.has(name)) continue;
    if (typeof value === "string") {
      const v = value.trim().slice(0, 5000);
      if (v) data[name] = data[name] ? `${data[name]}, ${v}` : v;
    } else if (value.size > 0) {
      if (value.size > MAX_FILE || !FILE_TYPES.test(value.type)) {
        return Response.json({ success: false, error: `${labelOf(name)}: use a JPG, PNG or PDF under 5 MB` }, { status: 400 });
      }
      uploads.push({ field: name, file: value });
    }
  }
  if (!Object.keys(data).length) return Response.json({ success: false }, { status: 400 });

  // Files are private: only signed-in admins can open them.
  const files: { field: string; key: string; name: string; type: string; size: number }[] = [];
  const attachments: { filename: string; content: Buffer; contentType?: string }[] = [];
  for (const { field, file } of uploads) {
    const body = Buffer.from(await file.arrayBuffer());
    const key = await putFile(newKey("private", file.name), body, file.type);
    files.push({ field, key, name: file.name, type: file.type, size: file.size });
    attachments.push({ filename: `${labelOf(field)} - ${file.name}`, content: body, contentType: file.type });
  }

  const id = await saveLead(type, data, files, attachments);
  if (!id) return Response.json({ success: false }, { status: 500 });
  return Response.json({ success: true, id });
}

/**
 * Store a lead, then email it to the notification addresses. Returns the lead id.
 * The email never blocks the lead: a failure is recorded on the lead instead.
 */
/**
 * Sends an enquiry to the CRM webhook(s): LEAD_WEBHOOK_URL for contact and
 * blog enquiries, plus BLOG_LEAD_WEBHOOK_URL for blog ones. Job applications
 * are not sent. Runs after the response; failures are only logged.
 */
async function pushToWebhooks(type: LeadType, id: number, data: Record<string, string>) {
  if (type === "career") return;
  const urls = [...new Set([process.env.LEAD_WEBHOOK_URL, type === "blog" ? process.env.BLOG_LEAD_WEBHOOK_URL : ""].map((u) => u?.trim()).filter(Boolean))] as string[];
  if (!urls.length) return;
  const slug = data["blog-slug"];
  const payload = {
    name: data["client-name"] ?? "",
    email: data["client-email"] ?? "",
    phone: data["client-phone"] ?? "",
    company: data["client-business"] ?? "",
    city: data["client-city"] ?? "",
    state: data["client-state"] ?? "",
    country: data["client-country"] ?? "",
    interest: data["client-interest"] ?? data["client-service"] ?? "",
    message: data["client-requirement"] ?? "",
    source: type === "blog" ? `Eatitude website: blog enquiry${slug ? ` (${slug})` : ""}` : "Eatitude website: contact form",
    formType: type,
    blogSlug: slug ?? null,
    leadId: id,
    submittedAt: new Date().toISOString(),
    timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    fields: Object.fromEntries(Object.entries(data).map(([k, v]) => [labelOf(k), v])),
  };
  await Promise.all(
    urls.map(async (url) => {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10_000),
        });
        const body = (await res.text().catch(() => "")).slice(0, 300);
        // Some CRMs answer 200 with {"success":false,"message":…} when they refuse a lead.
        let refused = false;
        try {
          refused = (JSON.parse(body) as { success?: unknown }).success === false;
        } catch {}
        if (!res.ok || refused) console.error(`[lead webhook] lead #${id}: HTTP ${res.status} ${body}`);
      } catch (e) {
        console.error(`[lead webhook] lead #${id}:`, e instanceof Error ? e.message : e);
      }
    }),
  );
}

export async function saveLead(
  type: LeadType,
  data: Record<string, string>,
  files: { field: string; key: string; name: string; type: string; size: number }[] = [],
  attachments: { filename: string; content: Buffer; contentType?: string }[] = [],
): Promise<number | null> {
  const lead = await one<{ id: number }>("insert into cms_leads (type, data, files) values ($1, $2, $3) returning id", [
    type,
    JSON.stringify(data),
    JSON.stringify(files),
  ]);
  if (!lead) return null;

  // Email and CRM webhook after the response is sent: a slow or unreachable
  // server must not keep the visitor waiting. The lead is already saved; a failure is
  // recorded on it and shown in Admin → Leads.
  const id = lead.id;
  const notify = async () => {
    try {
      const to = await getSetting<string[]>("notifyEmails", []);
      const fallback = (process.env.NOTIFY_EMAILS || "").split(",").map((s) => s.trim()).filter(Boolean);
      const who =
        type === "career"
          ? [data["client-firstname"], data["client-lastname"]].filter(Boolean).join(" ")
          : data["client-name"] || "";
      const subject =
        type === "career"
          ? `New job application${data["client-applied-for"] ? `: ${data["client-applied-for"]}` : ""}${who ? ` (${who})` : ""}`
          : type === "blog"
            ? `New blog enquiry${who ? `: ${who}` : ""}${data["blog-slug"] ? ` (article: ${data["blog-slug"]})` : ""}`
            : `New enquiry from the website${who ? `: ${who}` : ""}`;
      const rows = Object.entries(data);
      const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">
        <h2 style="margin:0 0 12px;color:#e96f24">${escapeHtml(subject)}</h2>
        <table cellpadding="8" style="border-collapse:collapse;width:100%;max-width:680px">
          ${rows
            .map(
              ([k, v]) =>
                `<tr><td style="border:1px solid #ddd;background:#f7f7f7;font-weight:bold;width:38%;vertical-align:top">${escapeHtml(labelOf(k))}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
            )
            .join("")}
        </table>
        ${files.length ? `<p>Attached: ${files.map((f) => escapeHtml(labelOf(f.field))).join(", ")}</p>` : ""}
        <p style="color:#888;font-size:12px">Lead #${id} · also saved in Admin → Leads</p></div>`;
      const text = `${subject}\n\n${rows.map(([k, v]) => `${labelOf(k)}: ${v}`).join("\n")}\n\nLead #${id}`;
      const replyTo = data["client-email"] && /^[^@\s]+@[^@\s]+$/.test(data["client-email"]) ? data["client-email"] : undefined;
      await sendMail({ to: to.length ? to : fallback, subject, html, text, replyTo, attachments });
      await query("update cms_leads set email_sent = true, email_error = null where id = $1", [id]);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error("[lead email]", msg);
      await query("update cms_leads set email_error = $2 where id = $1", [id, msg.slice(0, 500)]).catch(() => {});
    }
  };
  const background = () => Promise.all([notify(), pushToWebhooks(type, id, data)]);
  try {
    after(background);
  } catch {
    await background(); // outside a request (scripts)
  }

  return lead.id;
}
