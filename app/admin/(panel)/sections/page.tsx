import Link from "next/link";
import { requireUser } from "@/lib/cms/auth";
import { query } from "@/lib/cms/db";
import { LISTS } from "@/lib/cms/schema";

export const metadata = { title: "Sections & lists · Eatitude Admin" };

export default async function SectionsIndex() {
  await requireUser();
  const rows = await query<{ key: string; data: Record<string, Record<string, Record<string, unknown[]>>> }>(
    "select key, data from cms_content where key like 'options:%'",
  );
  const count = (key: string) => {
    const def = LISTS.find((l) => l.key === key)!;
    const data = rows.find((r) => r.key === `options:${key}`)?.data;
    const list = data?.[def.path[0]]?.[def.path[1]]?.[def.path[2]];
    return Array.isArray(list) ? list.length : 0;
  };
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Sections &amp; lists</h1>
          <p>Cards and lists that appear on the website. Add, edit, reorder or remove items.</p>
        </div>
      </div>
      <div className="adm-grid">
        {LISTS.map((l) => (
          <Link key={l.key} className="adm-tile" href={`/admin/sections/${l.key}`}>
            <small>{l.usedOn.toUpperCase()}</small>
            <b>{l.label}</b>
            <span>{l.description}</span>
            <span className="chip" style={{ alignSelf: "flex-start", marginTop: 4 }}>{count(l.key)} items</span>
          </Link>
        ))}
      </div>
    </>
  );
}
