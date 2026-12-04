import { requireUser } from "@/lib/cms/auth";
import { BlogAdmin } from "./BlogAdmin";
import "./blogs-admin.css";

export const metadata = { title: "Blog · Eatitude Admin" };

export default async function BlogsAdminPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const user = await requireUser();
  const tab = (await searchParams).tab;
  return <BlogAdmin initialTab={tab === "categories" || tab === "form" ? tab : "articles"} isAdmin={user.role === "admin"} />;
}
