import { handle, isResponse, jsonBody, needUser } from "@/lib/blog/http";
import { deletePost, getPostById, publishBlog, updatePost } from "@/lib/blog/store";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };
const notFound = () => Response.json({ success: false, message: "Article not found" }, { status: 404 });

export const GET = handle(async (_req: Request, { params }: Ctx) => {
  const u = await needUser();
  if (isResponse(u)) return u;
  const data = await getPostById((await params).id);
  return data ? Response.json({ success: true, data }) : notFound();
});

/** PUT: partial update, only fields present in the body change. */
export const PUT = handle(async (req: Request, { params }: Ctx) => {
  const u = await needUser();
  if (isResponse(u)) return u;
  const data = await updatePost((await params).id, await jsonBody(req));
  if (!data) return notFound();
  publishBlog();
  return Response.json({ success: true, data });
});

export const DELETE = handle(async (_req: Request, { params }: Ctx) => {
  const u = await needUser();
  if (isResponse(u)) return u;
  if (!(await deletePost((await params).id))) return notFound();
  publishBlog();
  return Response.json({ success: true });
});
