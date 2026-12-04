import { handle } from "@/lib/blog/http";
import { publicPosts } from "@/lib/blog/store";

export const runtime = "nodejs";

/** GET /api/public/blogs?category=&tag=&search=&featured=&page=&limit= : published posts, newest first. */
export const GET = handle(async (req: Request) => {
  const q = new URL(req.url).searchParams;
  const r = await publicPosts({
    category: q.get("category") ?? undefined,
    tag: q.get("tag") ?? undefined,
    search: q.get("search") ?? undefined,
    featured: q.get("featured") ?? undefined,
    page: Number(q.get("page")) || 1,
    limit: Number(q.get("limit")) || 20,
  });
  return Response.json({ success: true, ...r });
});
