import { handleLead } from "@/lib/cms/leads";

export const runtime = "nodejs";

/** Contact form: saved to Admin → Leads and emailed to the notification addresses. */
export const POST = (req: Request) => handleLead("contact", req);
