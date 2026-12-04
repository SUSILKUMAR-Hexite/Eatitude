import { handle } from "@/lib/blog/http";
import { readEnquiryForm } from "@/lib/blog/store";

export const runtime = "nodejs";

/** GET /api/public/blog-enquiry-form */
export const GET = handle(async () => Response.json({ form: await readEnquiryForm() }));
