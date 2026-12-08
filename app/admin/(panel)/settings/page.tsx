import { requireUser } from "@/lib/cms/auth";
import { getSetting } from "@/lib/cms/content";
import { smtpConfigured } from "@/lib/cms/mail";
import { usingS3 } from "@/lib/cms/storage";
import { SettingsForm } from "./SettingsForm";

export const metadata = { title: "Settings · Eatitude Admin" };

export default async function Settings() {
  await requireUser("admin");
  const emails = await getSetting<string[]>("notifyEmails", []);
  const env = (k: string) => !!process.env[k];
  const checks: [string, boolean, string][] = [
    ["Database", env("DATABASE_URL"), "DATABASE_URL"],
    ["Email (SMTP)", smtpConfigured(), smtpConfigured() ? `${process.env.SMTP_USER} via ${process.env.SMTP_HOST}` : "SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS"],
    ["Image storage (S3)", usingS3(), usingS3() ? `Bucket ${process.env.S3_BUCKET}` : "S3_BUCKET, S3_REGION, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY"],
    ["Spam protection (Turnstile)", env("TURNSTILE_SECRET") && env("NEXT_PUBLIC_TURNSTILE_KEY"), "NEXT_PUBLIC_TURNSTILE_KEY, TURNSTILE_SECRET"],
  ];
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Settings</h1>
          <p>Where leads are emailed, and the status of the server setup.</p>
        </div>
      </div>
      <SettingsForm initial={emails} smtp={smtpConfigured()} />
      <div className="adm-card">
        <h2>Server setup</h2>
        <p className="sub">These are set as environment variables on the hosting (Render → Environment). Passwords are never shown here.</p>
        <table className="t">
          <tbody>
            {checks.map(([name, ok, detail]) => (
              <tr key={name}>
                <td style={{ width: 230 }}><b>{name}</b></td>
                <td style={{ width: 120 }}>{ok ? <span className="chip ok">Ready</span> : <span className="chip warn">Not set</span>}</td>
                <td className="muted sm">{detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
