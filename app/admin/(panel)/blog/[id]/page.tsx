import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/cms/auth";
import { one, query } from "@/lib/cms/db";
import { blocksToSections } from "@/lib/cms/schema";
import { PostEditor } from "./PostEditor";
import type { PostInput } from "../../actions";

export const metadata = { title: "Edit post · Eatitude Admin" };

type Row = {
  id: number;
  title: string;
  slug: string;
  status: string;
  date_gmt: Date | null;
  excerpt: string;
  featured_image: { sourceUrl: string; altText?: string } | null;
  seo: { title?: string; metaDesc?: string; metaKeywords?: string };
  category_ids: number[];
  blocks: unknown[];
};

/** yyyy-mm-ddThh:mm in India time, for the datetime-local input. */
const toLocalInput = (d: Date) => new Date(d.getTime() + 330 * 60_000).toISOString().slice(0, 16);

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const categories = await query<{ id: number; name: string }>("select id, name from cms_categories order by name");

  let post: PostInput;
  if (id === "new") {
    post = {
      title: "",
      slug: "",
      status: "draft",
      date: toLocalInput(new Date()),
      excerpt: "",
      featuredImage: null,
      seo: { title: "", metaDesc: "", metaKeywords: "" },
      categoryIds: [],
      sections: [{ kind: "text", heading: "", level: 2, paragraphs: [""] }],
    };
  } else {
    if (!/^\d+$/.test(id)) notFound();
    const row = await one<Row>("select * from cms_posts where id = $1", [Number(id)]);
    if (!row) notFound();
    post = {
      id: row.id,
      title: row.title,
      slug: row.slug,
      status: row.status === "publish" ? "publish" : "draft",
      date: toLocalInput(row.date_gmt ? new Date(row.date_gmt) : new Date()),
      excerpt: row.excerpt ?? "",
      featuredImage: row.featured_image?.sourceUrl ? { sourceUrl: row.featured_image.sourceUrl, altText: row.featured_image.altText ?? "" } : null,
      seo: { title: row.seo?.title ?? "", metaDesc: row.seo?.metaDesc ?? "", metaKeywords: row.seo?.metaKeywords ?? "" },
      categoryIds: row.category_ids ?? [],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- stored block JSON
      sections: blocksToSections(row.blocks as any[]),
    };
  }

  return (
    <>
      <div className="adm-crumb"><Link href="/admin/blog">Blog posts</Link> /</div>
      <PostEditor initial={post} categories={categories} />
    </>
  );
}
