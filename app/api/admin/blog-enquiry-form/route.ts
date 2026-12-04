import { handle, isResponse, jsonBody, needUser } from "@/lib/blog/http";
import { publishBlog, readEnquiryForm, saveEnquiryForm } from "@/lib/blog/store";

export const runtime = "nodejs";

export const GET = handle(async () => {
  const u = await needUser();
  if (isResponse(u)) return u;
  return Response.json({ form: await readEnquiryForm() });
});

/** PUT: save; answers with what was actually stored (trimmed / capped). */
export const PUT = handle(async (req: Request) => {
  const u = await needUser("admin");
  if (isResponse(u)) return u;
  const form = await saveEnquiryForm(await jsonBody(req));
  publishBlog();
  return Response.json({ form });
});
