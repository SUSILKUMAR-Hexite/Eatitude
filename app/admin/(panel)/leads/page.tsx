import Link from "next/link";
import { requireUser } from "@/lib/cms/auth";
import { query, one } from "@/lib/cms/db";

export const metadata = { title: "Leads · Eatitude Admin" };

type Row = { id: number; type: string; data: Record<string, string>; status: string; created_at: Date; email_sent: boolean; email_error: string | null; files: unknown[] };
const PER_PAGE = 50;
const STATUSES = ["new", "contacted", "closed", "spam"];

export default async function Leads({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireUser();
  const sp = await searchParams;
  const type = sp.type === "contact" || sp.type === "career" || sp.type === "blog" ? sp.type : "";
  const status = STATUSES.includes(sp.status ?? "") ? sp.status! : "";
  const q = (sp.q ?? "").trim().slice(0, 100);
  const page = Math.max(1, Number(sp.page) || 1);

  const where: string[] = [];
  const params: unknown[] = [];
  if (type) where.push(`type = $${params.push(type)}`);
  if (status) where.push(`status = $${params.push(status)}`);
  if (q) where.push(`data::text ilike $${params.push(`%${q}%`)}`);
  const w = where.length ? `where ${where.join(" and ")}` : "";

  const [rows, total] = await Promise.all([
    query<Row>(`select id, type, data, status, created_at, email_sent, email_error, files from cms_leads ${w} order by created_at desc limit ${PER_PAGE} offset ${(page - 1) * PER_PAGE}`, params),
    one<{ n: string }>(`select count(*) n from cms_leads ${w}`, params),
  ]);
  const pages = Math.max(1, Math.ceil(Number(total?.n ?? 0) / PER_PAGE));
  const qs = (patch: Record<string, string | number>) => {
    const u = new URLSearchParams({ ...(type && { type }), ...(status && { status }), ...(q && { q }), ...Object.fromEntries(Object.entries(patch).map(([k, v]) => [k, String(v)])) });
    for (const [k, v] of [...u.entries()]) if (!v) u.delete(k);
    return `?${u}`;
  };
  const who = (l: Row) => (l.type === "career" ? [l.data["client-firstname"], l.data["client-lastname"]].filter(Boolean).join(" ") : l.data["client-name"]) || `Lead #${l.id}`;

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Leads</h1>
          <p>Every contact enquiry, blog enquiry and job application from the website.</p>
        </div>
        <a className="btn" href={`/api/admin/leads/export${qs({})}`}>⬇ Export to Excel (CSV)</a>
      </div>

      <form className="row" style={{ marginBottom: 14 }}>
        <input type="search" name="q" defaultValue={q} placeholder="Search name, email, phone…" style={{ flex: 1, minWidth: 200 }} />
        <select name="type" defaultValue={type} style={{ width: 170 }} aria-label="Type">
          <option value="">All types</option>
          <option value="contact">Enquiries</option>
          <option value="career">Job applications</option>
          <option value="blog">Blog enquiries</option>
        </select>
        <select name="status" defaultValue={status} style={{ width: 150 }} aria-label="Status">
          <option value="">Any status</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </select>
        <button className="btn p">Filter</button>
        {(type || status || q) && <Link className="btn" href="/admin/leads">Clear</Link>}
      </form>

      <div className="adm-card" style={{ padding: 0 }}>
        {rows.length === 0 ? (
          <div className="empty" style={{ margin: 20 }}>No leads match.</div>
        ) : (
          <div className="tbl-wrap">
            <table className="t">
              <thead><tr><th>Received</th><th>Name</th><th>Type</th><th>Details</th><th>Status</th><th>Email</th></tr></thead>
              <tbody>
                {rows.map((l) => (
                  <tr key={l.id}>
                    <td className="sm muted" style={{ whiteSpace: "nowrap" }}>{new Date(l.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</td>
                    <td><Link href={`/admin/leads/${l.id}`}><b>{who(l)}</b></Link><div className="muted sm">{l.data["client-email"] || l.data["client-phone"] || ""}</div></td>
                    <td><span className={`chip ${l.type === "career" ? "brand" : ""}`}>{l.type === "career" ? "Job" : l.type === "blog" ? "Blog" : "Enquiry"}</span></td>
                    <td className="sm" style={{ maxWidth: 320 }}>
                      {l.type === "career" ? l.data["client-applied-for"] : l.type === "blog" ? [l.data["client-interest"], l.data["blog-slug"]].filter(Boolean).join(" · ") : [l.data["client-service"], l.data["client-business"]].filter(Boolean).join(" · ")}
                      {l.files?.length ? <span className="muted"> · {l.files.length} file(s)</span> : null}
                    </td>
                    <td>{l.status === "new" ? <span className="chip warn">New</span> : l.status === "spam" ? <span className="chip bad">Spam</span> : <span className="chip">{l.status}</span>}</td>
                    <td>{l.email_sent ? <span className="chip ok">Sent</span> : l.email_error ? <span className="chip bad" title={l.email_error}>Failed</span> : <span className="chip">–</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {pages > 1 && (
        <div className="row" style={{ marginTop: 14, justifyContent: "center" }}>
          {page > 1 && <Link className="btn sm" href={qs({ page: page - 1 })}>← Newer</Link>}
          <span className="muted sm">Page {page} of {pages}</span>
          {page < pages && <Link className="btn sm" href={qs({ page: page + 1 })}>Older →</Link>}
        </div>
      )}
    </>
  );
}
