import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/cms/auth";
import { one } from "@/lib/cms/db";
import { listByKey } from "@/lib/cms/schema";
import { ListEditor } from "./ListEditor";

export const metadata = { title: "Edit list · Eatitude Admin" };

export default async function EditList({ params }: { params: Promise<{ key: string }> }) {
  await requireUser();
  const { key } = await params;
  const def = listByKey(key);
  if (!def) notFound();
  const row = await one<{ data: Record<string, Record<string, Record<string, Record<string, unknown>[]>>> }>(
    "select data from cms_content where key = $1",
    [`options:${key}`],
  );
  const items = row?.data?.[def.path[0]]?.[def.path[1]]?.[def.path[2]] ?? [];
  return (
    <>
      <div className="adm-crumb"><Link href="/admin/sections">Sections &amp; lists</Link> /</div>
      <div className="adm-head">
        <div>
          <h1>{def.label}</h1>
          <p>{def.description} Shown on: {def.usedOn}.</p>
        </div>
      </div>
      <ListEditor listKey={def.key} initial={items} />
    </>
  );
}
