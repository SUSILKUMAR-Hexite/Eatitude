import { getFile, mimeOf } from "@/lib/cms/storage";

/** Public site images (keys under "public/"). With S3, images are linked directly; this serves local uploads and old links. */
export async function GET(_req: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const { key } = await params;
  const rel = key.map(decodeURIComponent).join("/");
  if (rel.includes("..")) return new Response("Not found", { status: 404 });
  const file = await getFile(`public/${rel}`);
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(file.body), {
    headers: {
      "Content-Type": file.contentType || mimeOf(rel),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      // SVGs uploaded by admins must not run scripts when opened directly.
      "Content-Security-Policy": "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox",
    },
  });
}
