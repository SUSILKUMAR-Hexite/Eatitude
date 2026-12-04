import { handle, noCache } from "@/lib/blog/http";
import { publicCategories } from "@/lib/blog/store";

export const runtime = "nodejs";

/** GET /api/public/blog-categories : active categories with at least one published post. */
export const GET = handle(async () => Response.json({ categories: await publicCategories() }, { headers: noCache }));
