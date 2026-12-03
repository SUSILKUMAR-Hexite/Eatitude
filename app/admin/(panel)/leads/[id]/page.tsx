import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/cms/auth";
import { one } from "@/lib/cms/db";
import { labelOf } from "@/lib/cms/leads";
import { LeadActions } from "./LeadActions";

export const metadata = { title: "Lead · Eatitude Admin" };

type File = { field: string; key: string; name: string; type: string; size: number };
type Row = { id: number; type: string; data: Record<string, string>; files: File[]; status: string; notes: string; created_at: Date; email_sent: boolean; email_error: string | null };

export default async function Lead({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const l = await one<Row>("select * from cms_leads where id = $1", [Number(id)]);
  if (!l) notFound();
  const name = (l.type === "career" ? [l.data["client-firstname"], l.data["client-lastname"]].filter(Boolean).join(" ") : l.data["client-name"]) || `Lead #${l.id}`;
  const email = l.data["client-email"];
  const phone = l.data["client-phone"];

  return (
    <>
      <div className="adm-crumb"><Link href="/admin/leads">Leads</Link> /</div>
      <div className="adm-head">
        <div>
          <h1>{name}</h1>
          <p>
            {l.type === "career" ? "Job application" : "Enquiry"} · received {new Date(l.created_at).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })} · #{l.id}
          </p>
        </div>
        <div className="row">
          {email && <a className="btn p" href={`mailto:${email}`}>Email</a>}
          {phone && <a className="btn" href={`tel:${phone.replace(/\s/g, "")}`}>Call</a>}
          {phone && <a className="btn" href={`https://wa.me/${phone.replace(/\D/g, "")}`} target="_blank" rel="noopener">WhatsApp</a>}
        </div>
      </div>

      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "minmax(0, 1fr) minmax(260px, 340px)", alignItems: "start" }} className="post-grid">
        <div className="adm-card">
          <dl className="kv">
            {Object.entries(l.data).map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{labelOf(k)}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {l.files.length > 0 && (
            <>
              <div className="sec-h">Files</div>
              <div className="row">
                {l.files.map((f) => (
                  <a key={f.key} className="btn sm" href={`/api/admin/files/${f.key}?name=${encodeURIComponent(f.name)}`} target="_blank" rel="noopener">
                    📎 {labelOf(f.field)} ({f.size < 1024 ? `${f.size} bytes` : `${Math.round(f.size / 1024)} KB`})
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <LeadActions id={l.id} status={l.status} notes={l.notes} canDelete={user.role === "admin"} />
          <div className="adm-card">
            <h2>Email notification</h2>
            <p className="sm" style={{ margin: "8px 0 0" }}>
              {l.email_sent ? <span className="chip ok">Sent to the notification addresses</span> : l.email_error ? <><span className="chip bad">Not sent</span><br /><span className="muted">{l.email_error}</span></> : <span className="chip">Not sent</span>}
            </p>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 1000px) { .post-grid { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
