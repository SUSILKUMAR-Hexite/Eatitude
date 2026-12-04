import "server-only";
import { apiUser, type AdminUser, type Role } from "@/lib/cms/auth";
import { BlogError } from "./store";

/**
 * Route-handler wrapper: BlogError → its status and message; anything else is
 * logged and answered with a plain message (never the internal error).
 */
export function handle<C>(fn: (req: Request, ctx: C) => Promise<Response>) {
  return async (req: Request, ctx: C): Promise<Response> => {
    try {
      return await fn(req, ctx);
    } catch (e) {
      if (e instanceof BlogError) return Response.json({ success: false, message: e.message, ...e.extra }, { status: e.status });
      console.error("[blog api]", e);
      return Response.json({ success: false, message: "Something went wrong. Please try again." }, { status: 500 });
    }
  };
}

/** Signed-in admin user, or throws a Response-carrying error the caller returns. */
export async function needUser(role?: Role): Promise<AdminUser | Response> {
  return apiUser(role);
}

export const isResponse = (v: unknown): v is Response => v instanceof Response;

export async function jsonBody(req: Request): Promise<Record<string, unknown>> {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object" || Array.isArray(b)) throw new BlogError("Send a JSON object");
  return b as Record<string, unknown>;
}

export const noCache = { "Cache-Control": "no-cache" };
