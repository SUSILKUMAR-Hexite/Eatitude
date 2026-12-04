import { handle, isResponse, jsonBody, needUser } from "@/lib/blog/http";
import { createCategory, publishBlog, syncCategories } from "@/lib/blog/store";

export const runtime = "nodejs";

/** GET: every category (incl. ones only used by posts) with post counts. */
export const GET = handle(async () => {
  const u = await needUser();
  if (isResponse(u)) return u;
  return Response.json({ categories: await syncCategories() });
});

/** POST: add a category (admins only). */
export const POST = handle(async (req: Request) => {
  const u = await needUser("admin");
  if (isResponse(u)) return u;
  const category = await createCategory(await jsonBody(req));
  publishBlog();
  return Response.json({ category }, { status: 201 });
});
