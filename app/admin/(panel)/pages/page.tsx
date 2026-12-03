import Link from "next/link";
import { requireUser } from "@/lib/cms/auth";
import { query } from "@/lib/cms/db";
import { PAGES } from "@/lib/cms/schema";
import { timeAgo } from "../format";

export const metadata = { title: "Page text · Eatitude Admin" };

export default async function PagesIndex() {
  await requireUser();
  const rows = await query<{ key: string; updated_at: Date }>("select key, updated_at from cms_content where key like 'page:%'");
  const updated = new Map(rows.map((r) => [r.key.slice(5), r.updated_at]));
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Page text</h1>
          <p>Change the headings, paragraphs, buttons and images of these pages. The layout and design stay the same.</p>
        </div>
      </div>
      <div className="adm-grid">
        {PAGES.map((p) => (
          <Link key={p.slug} className="adm-tile" href={`/admin/pages/${p.slug}`}>
            <small>{p.path}</small>
            <b>{p.label}</b>
            <span>{updated.get(p.uri) ? `Updated ${timeAgo(updated.get(p.uri)!)}` : "Not imported yet"}</span>
          </Link>
        ))}
      </div>
      <div className="notice" style={{ marginTop: 18 }}>
        <span aria-hidden>ℹ</span>
        <span>
          Other pages (About, service pages, the M pages, Privacy, Terms) are built into the website code. Ask your developer to change them; they
          will become editable here in the next phase.
        </span>
      </div>
    </>
  );
}
