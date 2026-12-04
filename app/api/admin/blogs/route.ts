import { handle, isResponse, jsonBody, needUser } from "@/lib/blog/http";
import { adminPosts, createPost, publishBlog } from "@/lib/blog/store";

export const runtime = "nodejs";

/** GET /api/admin/blogs?search=&category=&status=published|draft : all posts + stats. */
export const GET = handle(async (req: Request) => {
  const u = await needUser();
  if (isResponse(u)) return u;
  const q = new URL(req.url).searchParams;
  const r = await adminPosts({ search: q.get("search") ?? "", category: q.get("category") ?? "", status: q.get("status") ?? "" });
  return Response.json({ success: true, ...r });
});

/** POST /api/admin/blogs : create a post. */
export const POST = handle(async (req: Request) => {
  const u = await needUser();
  if (isResponse(u)) return u;
  const data = await createPost(await jsonBody(req));
  publishBlog();
  return Response.json({ success: true, data }, { status: 201 });
});
