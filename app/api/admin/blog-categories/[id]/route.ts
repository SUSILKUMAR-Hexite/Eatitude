import { handle, isResponse, jsonBody, needUser } from "@/lib/blog/http";
import { deleteCategory, publishBlog, updateCategory } from "@/lib/blog/store";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };
const notFound = () => Response.json({ message: "Category not found" }, { status: 404 });

/** PUT: edit; a rename carries over to the category's articles. */
export const PUT = handle(async (req: Request, { params }: Ctx) => {
  const u = await needUser("admin");
  if (isResponse(u)) return u;
  const category = await updateCategory((await params).id, await jsonBody(req));
  if (!category) return notFound();
  publishBlog();
  return Response.json({ category });
});

/** DELETE ?moveTo=<id> : 409 with postCount if it has articles and no moveTo. */
export const DELETE = handle(async (req: Request, { params }: Ctx) => {
  const u = await needUser("admin");
  if (isResponse(u)) return u;
  const moveTo = new URL(req.url).searchParams.get("moveTo");
  if (!(await deleteCategory((await params).id, moveTo))) return notFound();
  publishBlog();
  return Response.json({ success: true });
});
