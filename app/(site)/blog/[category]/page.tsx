import { notFound, permanentRedirect, redirect } from "next/navigation";
import { currentUser } from "@/lib/cms/auth";
import { articlePath } from "@/lib/blog/cms";
import { cachedPost, cachedSlugs, postBySlug } from "@/lib/blog/store";

/**
 * /blog/:slug, the short/old address of an article: redirects to its
 * canonical /blog/:categorySlug/:slug. (The folder is named [category]
 * because Next.js needs one name per level; here it holds the post slug.)
 */
export default async function ShortArticleAddress({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const slug = decodeURIComponent((await params).category);
  const preview = (await searchParams).preview === "true";
  let post = await cachedPost(slug);
  if (!post && (await currentUser())) post = await postBySlug(slug, true);
  if (!post) notFound();
  const path = articlePath({ ...post, category: post.category || "General" }, new Map(await cachedSlugs()));
  if (preview) redirect(`${path}?preview=true`);
  permanentRedirect(path);
}
