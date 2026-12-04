import { currentUser } from "@/lib/cms/auth";
import { articlePath } from "@/lib/blog/cms";
import { handle } from "@/lib/blog/http";
import { addView, categorySlugs, postBySlug, publicCategories, relatedPosts } from "@/lib/blog/store";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ slug: string }> };

/**
 * GET /api/public/blogs/:slug : one post with its canonical path, related posts
 * and category. Drafts only for a signed-in admin (preview). Published,
 * non-preview reads count a view.
 */
export const GET = handle(async (req: Request, { params }: Ctx) => {
  const { slug } = await params;
  const preview = new URL(req.url).searchParams.get("preview") === "true";
  let post = await postBySlug(slug);
  let isPreview = false;
  // Drafts and ?preview=true reads: only for a signed-in admin, never counted.
  if ((!post || preview) && (await currentUser())) {
    const any = await postBySlug(slug, true);
    if (any) {
      post = any;
      isPreview = true;
    }
  }
  if (!post) return Response.json({ success: false, message: "Article not found" }, { status: 404 });

  const slugs = await categorySlugs();
  const related = await relatedPosts(post);
  const pub = await publicCategories();
  const cat = pub.find((c) => c.name.toLowerCase() === post.category.toLowerCase());
  if (!isPreview) await addView(post.id);

  return Response.json(
    {
      success: true,
      data: post,
      path: articlePath(post, slugs),
      related,
      category: cat ? { name: cat.name, slug: cat.slug } : null,
    },
    { headers: isPreview ? { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } : undefined },
  );
});
