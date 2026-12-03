import { requireUser } from "@/lib/cms/auth";
import { query } from "@/lib/cms/db";
import { CategoriesEditor } from "./CategoriesEditor";

export const metadata = { title: "Blog categories · Eatitude Admin" };

export default async function Categories() {
  await requireUser();
  const cats = await query<{ id: number; name: string; slug: string; posts: string }>(
    "select c.id, c.name, c.slug, (select count(*) from cms_posts p where c.id = any(p.category_ids)) posts from cms_categories c order by c.name",
  );
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Blog categories</h1>
          <p>Labels shown on blog cards and posts.</p>
        </div>
      </div>
      <CategoriesEditor initial={cats.map((c) => ({ ...c, posts: Number(c.posts) }))} />
    </>
  );
}
