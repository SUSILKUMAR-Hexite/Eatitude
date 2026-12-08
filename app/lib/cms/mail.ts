import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Outgoing email. Two ways, the first one set up wins:
 *
 * 1. Resend (HTTPS API; works on hosts that block SMTP ports, e.g. Render's free plan)
 *      RESEND_API_KEY=re_…
 *      MAIL_FROM="Eatitude Website <website@eatitude.com>"   (a domain verified in Resend)
 *
 * 2. SMTP (e.g. Gmail / Google Workspace with an App Password)
 *      SMTP_HOST=smtp.gmail.com  SMTP_PORT=587  SMTP_USER=…  SMTP_PASS=…
 *      SMTP_FROM="Eatitude Website <tandav@eatitude.com>"   (defaults to SMTP_USER)
 */
let transporter: Transporter | null = null;

export const smtpConfigured = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
const resendConfigured = () => !!process.env.RESEND_API_KEY?.trim();

export const mailConfigured = () => resendConfigured() || smtpConfigured();

// Resend's shared test sender; only delivers to the Resend account's own address.
const RESEND_TEST_FROM = "Eatitude Website <onboarding@resend.dev>";

const fromAddress = () =>
  process.env.MAIL_FROM?.trim() ||
  (resendConfigured() ? RESEND_TEST_FROM : process.env.SMTP_FROM || process.env.SMTP_USER || "");

/** Shown in Admin → Settings. */
export const mailDescription = () =>
  resendConfigured()
    ? `Resend, from ${fromAddress()}`
    : smtpConfigured()
      ? `${process.env.SMTP_USER} via ${process.env.SMTP_HOST}`
      : "Not set: add RESEND_API_KEY and MAIL_FROM (or SMTP_HOST, SMTP_USER, SMTP_PASS)";

const transport = () => {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      // Fail in seconds, not nodemailer's default 2 minutes, if the server is unreachable.
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 30_000,
    });
  }
  return transporter;
};

export type Mail = {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer; contentType?: string }[];
};

async function sendWithResend(mail: Mail) {
  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(20_000),
      body: JSON.stringify({
        from: fromAddress(),
        to: mail.to,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
        ...(mail.replyTo && { reply_to: mail.replyTo }),
        ...(mail.attachments?.length && {
          attachments: mail.attachments.map((a) => ({
            filename: a.filename,
            content: a.content.toString("base64"),
            ...(a.contentType && { content_type: a.contentType }),
          })),
        }),
      }),
    });
  } catch (e) {
    const why = e instanceof Error ? (e.name === "TimeoutError" ? "no answer in 20 s" : e.message) : String(e);
    throw new Error(`Resend: ${why}`);
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(`Resend (${res.status}): ${body?.message ?? res.statusText}`);
  }
}

export async function sendMail(mail: Mail) {
  if (!mailConfigured()) throw new Error("Email is not set up on the server (RESEND_API_KEY, or SMTP_HOST, SMTP_USER, SMTP_PASS)");
  if (!mail.to.length) throw new Error("No recipients: add notification emails in Admin → Settings");
  if (resendConfigured()) return sendWithResend(mail);
  await transport().sendMail({
    from: fromAddress(),
    to: mail.to.join(", "),
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    replyTo: mail.replyTo,
    attachments: mail.attachments,
  });
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
