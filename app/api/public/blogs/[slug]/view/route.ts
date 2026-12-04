import { handle } from "@/lib/blog/http";
import { addView, postBySlug } from "@/lib/blog/store";

export const runtime = "nodejs";

/** POST /api/public/blogs/:slug/view : sent once by the article page (published posts only). */
export const POST = handle(async (_req: Request, { params }: { params: Promise<{ slug: string }> }) => {
  const post = await postBySlug((await params).slug);
  if (post) await addView(post.id);
  return new Response(null, { status: 204 });
});
