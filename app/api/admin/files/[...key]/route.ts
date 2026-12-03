import { apiUser } from "@/lib/cms/auth";
import { getFile, mimeOf } from "@/lib/cms/storage";

/** Private files (job applicants' photos and documents): signed-in admins only. */
export async function GET(req: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const user = await apiUser();
  if (user instanceof Response) return user;
  const key = (await params).key.map(decodeURIComponent).join("/");
  if (!key.startsWith("private/") || key.includes("..")) return new Response("Not found", { status: 404 });
  const file = await getFile(key);
  if (!file) return new Response("Not found", { status: 404 });
  const name = new URL(req.url).searchParams.get("name") || key.split("/").pop()!;
  const type = file.contentType || mimeOf(key);
  const inline = /^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(type);
  return new Response(new Uint8Array(file.body), {
    headers: {
      "Content-Type": type,
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(name)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; sandbox",
    },
  });
}
