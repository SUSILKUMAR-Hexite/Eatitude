import { phoneDigits, validateLead } from "@/lib/blog/cms";
import { handle } from "@/lib/blog/http";
import { saveLead } from "@/lib/cms/leads";

export const runtime = "nodejs";

// 5 enquiries per IP per 10 minutes (per server instance).
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW)) hits.delete(k);
  return false;
};

const OK = { success: true, message: "Thank you! Our team will reach out to you shortly." };

/** POST /api/public/blogs/lead : the Enquire Now form beside articles. */
export const POST = handle(async (req: Request) => {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b || typeof b !== "object") return Response.json({ success: false, message: "Please fill in the form." }, { status: 400 });

  // Honeypot: real visitors never see or fill this field.
  if (typeof b.website === "string" && b.website.trim()) return Response.json(OK, { status: 201 });

  const errors = validateLead(b);
  if (Object.keys(errors).length)
    return Response.json({ success: false, message: Object.values(errors)[0], errors }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip))
    return Response.json({ success: false, message: "Too many enquiries from this connection. Please try again in a few minutes." }, { status: 429 });

  const digits = phoneDigits(String(b.phone));
  const blogSlug = String(b.blogSlug ?? "").trim().slice(0, 120);
  const data: Record<string, string> = {
    "client-name": String(b.name).trim().slice(0, 100),
    "client-email": String(b.email).trim().toLowerCase().slice(0, 200),
    "client-phone": digits.length === 10 ? `+91 ${digits}` : `+${digits}`,
  };
  const interest = String(b.courseOfInterest ?? b.interest ?? "").trim().slice(0, 80);
  if (interest) data["client-interest"] = interest;
  if (blogSlug) data["blog-slug"] = blogSlug;
  data.source = "BLOG_SIDEBAR_FORM";
  data["client-requirement"] = `Captured from blog post: ${blogSlug || "(unknown)"}`;

  const id = await saveLead("blog", data);
  if (!id) return Response.json({ success: false, message: "We couldn't send your enquiry. Please try again." }, { status: 500 });

  // Optional webhook, fire-and-forget.
  const hook = process.env.BLOG_LEAD_WEBHOOK_URL;
  if (hook) {
    fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        name: data["client-name"],
        email: data["client-email"],
        phone: data["client-phone"],
        interest: interest || null,
        blogSlug,
        source: "blog-sidebar-form",
      }),
    }).catch((e) => console.error("[blog lead webhook]", e instanceof Error ? e.message : e));
  }

  return Response.json(OK, { status: 201 });
});
