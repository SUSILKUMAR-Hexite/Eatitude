import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostCard } from "@/components/blog/Cards";
import { cachedCategories, cachedCategoryPosts } from "@/lib/blog/store";
import { pageMetadata } from "@/utils/pageMetadata";
import { webPageSchema } from "@/utils/schema";
import "@/components/blog/blog.css";

type Props = { params: Promise<{ categorySlug: string }> };

const findCategory = async (slug: string) =>
  (await cachedCategories()).find((c) => c.slug === decodeURIComponent(slug)) ?? null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = await findCategory((await params).categorySlug);
  if (!cat) return { title: "Category not found", robots: { index: false } };
  return pageMetadata({
    title: `${cat.name} | Eatitude Blog`,
    absoluteTitle: true,
    description: cat.description || `Articles about ${cat.name.toLowerCase()} for restaurant, café and cloud kitchen owners, from Eatitude's F&B consultants.`,
    path: `/blogs/${cat.slug}`,
    image: cat.image ? { url: cat.image, alt: cat.imageAlt || cat.name } : undefined,
  });
}

/** One category: its description and published articles, newest first. */
export default async function BlogCategory({ params }: Props) {
  const cat = await findCategory((await params).categorySlug);

  if (!cat) {
    return (
      <main className="flex min-w-[300px] flex-1 flex-col">
        <section className="container-x flex flex-col items-start gap-6 py-24">
          <h1 className="page-title font-bold">Category not found</h1>
          <p className="text-lead font-light text-muted">This topic doesn&apos;t exist or has no published articles.</p>
          <Link href="/blogs" className="u-link text-brand">← Back to the blog</Link>
        </section>
      </main>
    );
  }

  const posts = await cachedCategoryPosts(cat.name);
  const path = `/blogs/${cat.slug}`;

  return (
    <main className="flex min-w-[300px] flex-1 flex-col">
      <JsonLd data={webPageSchema("CollectionPage", { name: cat.name, description: cat.description || cat.name, path })} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blogs" },
          { name: cat.name, path },
        ]}
      />
      <section className="relative w-full border-b border-line">
        <div className="page-hero container-x flex flex-col items-start gap-6 pb-14 pt-10 md:pb-20 md:pt-14">
          <h1 className="page-title font-bold">{cat.name}</h1>
          {cat.description && <p className="max-w-2xl text-lead font-light text-muted">{cat.description}</p>}
        </div>
      </section>
      <section className="relative w-full py-16 md:py-24">
        <div className="container-x">
          {posts.length ? (
            <ul className="bl-grid">
              {posts.map((p) => <PostCard key={p.id} p={p} />)}
            </ul>
          ) : (
            <p className="bl-empty">No articles in this topic yet.</p>
          )}
        </div>
      </section>
    </main>
  );
}
