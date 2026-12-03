import { apiUser } from "@/lib/cms/auth";
import { query } from "@/lib/cms/db";
import { labelOf } from "@/lib/cms/leads";

/** Leads as CSV (opens in Excel / Google Sheets). Same filters as the Leads page. */
export async function GET(req: Request) {
  const user = await apiUser();
  if (user instanceof Response) return user;
  const sp = new URL(req.url).searchParams;
  const where: string[] = [];
  const params: unknown[] = [];
  const type = sp.get("type");
  const status = sp.get("status");
  const q = sp.get("q")?.trim();
  if (type === "contact" || type === "career") where.push(`type = $${params.push(type)}`);
  if (status && ["new", "contacted", "closed", "spam"].includes(status)) where.push(`status = $${params.push(status)}`);
  if (q) where.push(`data::text ilike $${params.push(`%${q.slice(0, 100)}%`)}`);
  const rows = await query<{ id: number; type: string; data: Record<string, string>; status: string; notes: string; created_at: Date }>(
    `select id, type, data, status, notes, created_at from cms_leads ${where.length ? `where ${where.join(" and ")}` : ""} order by created_at desc limit 20000`,
    params,
  );

  const fields = [...new Set(rows.flatMap((r) => Object.keys(r.data)))];
  // Cells starting with = + - @ are prefixed so Excel does not run them as formulas.
  const cell = (v: unknown) => {
    let s = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ["ID", "Received", "Type", "Status", ...fields.map(labelOf), "Notes"];
  const lines = rows.map((r) =>
    [r.id, new Date(r.created_at).toLocaleString("en-IN"), r.type === "career" ? "Job application" : "Enquiry", r.status, ...fields.map((f) => r.data[f] ?? ""), r.notes]
      .map(cell)
      .join(","),
  );
  const csv = "﻿" + [head.map(cell).join(","), ...lines].join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="eatitude-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
