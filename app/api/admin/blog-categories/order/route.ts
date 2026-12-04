import { BlogError } from "@/lib/blog/store";
import { handle, isResponse, jsonBody, needUser } from "@/lib/blog/http";
import { publishBlog, reorderCategories, syncCategories } from "@/lib/blog/store";

export const runtime = "nodejs";

/** PUT { ids: [...] } : all category ids, first to last. */
export const PUT = handle(async (req: Request) => {
  const u = await needUser("admin");
  if (isResponse(u)) return u;
  const { ids } = await jsonBody(req);
  if (!Array.isArray(ids) || !ids.every((x) => typeof x === "string")) throw new BlogError("Send { ids: [...] }");
  await reorderCategories(ids as string[]);
  publishBlog();
  return Response.json({ categories: await syncCategories() });
});
