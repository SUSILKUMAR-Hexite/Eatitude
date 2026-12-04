import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryCard } from "@/components/blog/Cards";
import { cachedCategories } from "@/lib/blog/store";
import { webPageSchema } from "@/utils/schema";
import { DESCRIPTION, PATH, TITLE } from "./layout";
import "@/components/blog/blog.css";

/** Blog home: one card per active category that has published articles. */
export default async function BlogHome() {
  const categories = await cachedCategories();

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <JsonLd data={webPageSchema("CollectionPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blogs" }]} />
      <section className="relative w-full border-b border-line">
        <div className="page-hero container-x flex flex-col items-start gap-6 pb-14 pt-10 md:pb-20 md:pt-14">
          <h1 className="page-title font-bold">Blog</h1>
          <p className="max-w-2xl text-lead font-light text-muted">
            Practical guides for restaurant, café and cloud kitchen owners: menus, food cost, operations, licences and marketing.
            Pick a topic to start.
          </p>
        </div>
      </section>
      <section className="relative w-full py-16 md:py-24">
        <div className="container-x">
          {categories.length ? (
            <ul className="bl-grid">
              {categories.map((c) => <CategoryCard key={c.id} c={c} />)}
            </ul>
          ) : (
            <p className="bl-empty">No articles have been published yet. Please check back soon.</p>
          )}
        </div>
      </section>
    </main>
  );
}
