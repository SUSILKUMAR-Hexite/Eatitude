import "./admin.css";
import { requireUser } from "@/lib/cms/auth";
import { one } from "@/lib/cms/db";
import { Sidebar } from "./Sidebar";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const newLeads = Number((await one<{ n: string }>("select count(*) n from cms_leads where status = 'new'").catch(() => null))?.n ?? 0);
  return (
    <div className="adm">
      <Sidebar user={user} newLeads={newLeads} />
      <main className="adm-main">{children}</main>
    </div>
  );
}
