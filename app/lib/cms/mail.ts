import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Outgoing email over SMTP (e.g. Gmail / Google Workspace with an App Password):
 *   SMTP_HOST=smtp.gmail.com  SMTP_PORT=587  SMTP_USER=…  SMTP_PASS=…
 *   SMTP_FROM="Eatitude Website <tandav@eatitude.com>"   (defaults to SMTP_USER)
 */
let transporter: Transporter | null = null;

export const smtpConfigured = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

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

export async function sendMail(mail: Mail) {
  if (!smtpConfigured()) throw new Error("SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_PASS)");
  if (!mail.to.length) throw new Error("No recipients: add notification emails in Admin → Settings");
  await transport().sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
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
