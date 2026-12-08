import Link from "next/link";
import { requireUser } from "@/lib/cms/auth";
import { query, one } from "@/lib/cms/db";
import { mailConfigured } from "@/lib/cms/mail";
import { usingS3 } from "@/lib/cms/storage";
import { getSetting } from "@/lib/cms/content";

export const metadata = { title: "Dashboard · Eatitude Admin" };

type LeadRow = { id: number; type: string; data: Record<string, string>; status: string; created_at: Date; email_sent: boolean };

export default async function Dashboard() {
  const user = await requireUser();
  const [counts, recent, notify] = await Promise.all([
    one<{ leads_new: string; leads_week: string; posts: string; drafts: string; media: string }>(`select
      (select count(*) from cms_leads where status = 'new') leads_new,
      (select count(*) from cms_leads where created_at > now() - interval '7 days') leads_week,
      (select count(*) from blog_posts where is_published) posts,
      (select count(*) from blog_posts where not is_published) drafts,
      (select count(*) from cms_media) media`),
    query<LeadRow>("select id, type, data, status, created_at, email_sent from cms_leads order by created_at desc limit 6"),
    getSetting<string[]>("notifyEmails", []),
  ]);

  const issues: string[] = [];
  if (!mailConfigured()) issues.push("Email is not set up on the server, so new leads are saved but not emailed. Add RESEND_API_KEY and MAIL_FROM (or SMTP_HOST, SMTP_USER and SMTP_PASS).");
  if (!notify.length) issues.push("No notification emails yet: add up to 10 addresses in Settings.");
  if (!usingS3()) issues.push("Images are stored on this server's disk (S3 is not configured). Set the S3_* variables before going live.");
  if (!process.env.TURNSTILE_SECRET) issues.push("Spam protection (Turnstile) is off: set TURNSTILE_SECRET.");

  const who = (l: LeadRow) =>
    l.type === "career" ? [l.data["client-firstname"], l.data["client-lastname"]].filter(Boolean).join(" ") : l.data["client-name"];

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Hello{user.name ? `, ${user.name.split(" ")[0]}` : ""}</h1>
          <p>Edit the website, read new enquiries and manage the blog.</p>
        </div>
        <Link className="btn p" href="/admin/blogs/new">+ New article</Link>
      </div>

      {user.role === "admin" && issues.length > 0 && (
        <div className="notice" style={{ marginBottom: 16 }}>
          <span aria-hidden>⚠</span>
          <div>
            <b>Finish setup</b>
            <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
              {issues.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        </div>
      )}

      <div className="adm-grid">
        <Link className="adm-stat" href="/admin/leads?status=new"><b>{counts?.leads_new ?? 0}</b><span>New leads</span></Link>
        <Link className="adm-stat" href="/admin/leads"><b>{counts?.leads_week ?? 0}</b><span>Leads in the last 7 days</span></Link>
        <Link className="adm-stat" href="/admin/blogs"><b>{counts?.posts ?? 0}</b><span>Published posts{Number(counts?.drafts) ? ` · ${counts?.drafts} draft` : ""}</span></Link>
        <Link className="adm-stat" href="/admin/media"><b>{counts?.media ?? 0}</b><span>Images</span></Link>
      </div>

      <div className="adm-card" style={{ marginTop: 16 }}>
        <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
          <h2>Latest leads</h2>
          <Link className="btn sm" href="/admin/leads">All leads</Link>
        </div>
        {recent.length === 0 ? (
          <div className="empty">No enquiries yet. Contact and careers form submissions will appear here.</div>
        ) : (
          <div className="tbl-wrap">
            <table className="t">
              <tbody>
                {recent.map((l) => (
                  <tr key={l.id}>
                    <td style={{ width: 90 }}><span className={`chip ${l.type === "career" ? "brand" : ""}`}>{l.type === "career" ? "Job" : "Enquiry"}</span></td>
                    <td><Link href={`/admin/leads/${l.id}`}><b>{who(l) || `Lead #${l.id}`}</b></Link><div className="muted sm">{l.data["client-applied-for"] || l.data["client-service"] || l.data["client-email"] || ""}</div></td>
                    <td style={{ width: 120 }}>{l.status === "new" ? <span className="chip warn">New</span> : <span className="chip">{l.status}</span>}</td>
                    <td className="muted sm" style={{ width: 150, textAlign: "right" }}>{new Date(l.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="sec-h">Edit the website</div>
      <div className="adm-grid">
        <Link className="adm-tile" href="/admin/pages"><small>PAGE TEXT</small><b>Home, Contact, Careers</b><span>Headings, paragraphs, buttons and images on these pages.</span></Link>
        <Link className="adm-tile" href="/admin/sections"><small>LISTS</small><b>Services, achievements, process…</b><span>Cards and lists shown on the home page, and job roles.</span></Link>
        <Link className="adm-tile" href="/admin/sections/careers"><small>CAREERS</small><b>Job roles</b><span>Internal (Eatitude) and External (restaurant) openings.</span></Link>
        <Link className="adm-tile" href="/admin/blogs"><small>BLOG</small><b>Posts & SEO</b><span>Write articles, manage categories and the Enquire Now form.</span></Link>
      </div>
    </>
  );
}
