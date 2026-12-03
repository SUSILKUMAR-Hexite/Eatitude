import Link from "next/link";
import { requireUser } from "@/lib/cms/auth";
import { query } from "@/lib/cms/db";

export const metadata = { title: "Blog posts · Eatitude Admin" };

type Row = { id: number; title: string; slug: string; status: string; date_gmt: Date | null; modified_gmt: Date | null; seo: { metaDesc?: string }; cats: string[] | null };

export default async function BlogIndex() {
  await requireUser();
  const posts = await query<Row>(
    `select p.id, p.title, p.slug, p.status, p.date_gmt, p.modified_gmt, p.seo,
       (select array_agg(c.name order by c.name) from cms_categories c where c.id = any(p.category_ids)) cats
     from cms_posts p order by coalesce(p.date_gmt, p.created_at) desc`,
  );
  const fmt = (d: Date | null) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "–");
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Blog posts</h1>
          <p>Posts appear on /blog when published. Drafts stay hidden.</p>
        </div>
        <Link className="btn p" href="/admin/blog/new">+ New post</Link>
      </div>
      <div className="adm-card" style={{ padding: 0 }}>
        {posts.length === 0 ? (
          <div className="empty" style={{ margin: 20 }}>No posts yet.</div>
        ) : (
          <div className="tbl-wrap">
            <table className="t">
              <thead>
                <tr><th>Title</th><th>Status</th><th>Categories</th><th>Date</th><th /></tr>
              </thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/admin/blog/${p.id}`}><b>{p.title}</b></Link>
                      <div className="muted sm">/blog/{p.id}/{p.slug}</div>
                      {!p.seo?.metaDesc && <div className="sm" style={{ color: "#ffd77a" }}>No meta description</div>}
                    </td>
                    <td>{p.status === "publish" ? <span className="chip ok">Published</span> : <span className="chip warn">Draft</span>}</td>
                    <td className="sm">{p.cats?.join(", ") || <span className="muted">–</span>}</td>
                    <td className="sm muted">{fmt(p.date_gmt)}</td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <Link className="btn sm" href={`/admin/blog/${p.id}`}>Edit</Link>{" "}
                      {p.status === "publish" && <a className="btn sm" href={`/blog/${p.id}/${p.slug}`} target="_blank" rel="noopener">View ↗</a>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
