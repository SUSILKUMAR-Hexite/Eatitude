import { notFound } from "next/navigation";
import { requireUser } from "@/lib/cms/auth";
import { getPostById } from "@/lib/blog/store";
import { BlogEditor } from "../../BlogEditor";
import "../../blogs-admin.css";

export const metadata = { title: "Edit article · Eatitude Admin" };

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const post = await getPostById((await params).id);
  if (!post) notFound();
  return <BlogEditor initial={post} />;
}
