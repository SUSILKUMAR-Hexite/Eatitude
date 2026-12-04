import { handle, isResponse, needUser } from "@/lib/blog/http";
import { publishBlog, togglePublish } from "@/lib/blog/store";

export const runtime = "nodejs";

/** PATCH /api/admin/blogs/:id/publish : toggle published. */
export const PATCH = handle(async (_req: Request, { params }: { params: Promise<{ id: string }> }) => {
  const u = await needUser();
  if (isResponse(u)) return u;
  const isPublished = await togglePublish((await params).id);
  if (isPublished === null) return Response.json({ success: false, message: "Article not found" }, { status: 404 });
  publishBlog();
  return Response.json({ success: true, isPublished });
});
