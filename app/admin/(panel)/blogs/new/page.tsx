import { requireUser } from "@/lib/cms/auth";
import { BlogEditor } from "../BlogEditor";
import "../blogs-admin.css";

export const metadata = { title: "New article · Eatitude Admin" };

export default async function NewArticle() {
  await requireUser();
  return <BlogEditor />;
}
