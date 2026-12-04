import { handle } from "@/lib/blog/http";
import { publicCategories, publicPosts } from "@/lib/blog/store";

export const runtime = "nodejs";

/** GET /api/public/blog-categories/:slug : the category and its published posts (≤200). */
export const GET = handle(async (_req: Request, { params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const category = (await publicCategories()).find((c) => c.slug === slug);
  if (!category) return Response.json({ success: false, message: "Category not found" }, { status: 404 });
  const { data } = await publicPosts({ category: category.name, limit: 200, max: 200 });
  return Response.json({ category, posts: data });
});
