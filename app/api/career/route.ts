import { handleLead } from "@/lib/cms/leads";

export const runtime = "nodejs";

/** Careers form (with file uploads): saved to Admin → Leads and emailed with the files attached. */
export const POST = (req: Request) => handleLead("career", req);
