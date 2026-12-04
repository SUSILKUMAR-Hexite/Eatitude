import { handle, isResponse, needUser } from "@/lib/blog/http";
import { one } from "@/lib/cms/db";
import { newKey, publicUrl, putFile } from "@/lib/cms/storage";

export const runtime = "nodejs";

const TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

/** POST multipart `image` (≤10 MB, JPG/PNG/WebP/GIF) → stored in the media library. */
export const POST = handle(async (req: Request) => {
  const u = await needUser();
  if (isResponse(u)) return u;
  const form = await req.formData().catch(() => null);
  const file = form?.get("image");
  if (!(file instanceof File) || !file.size) return Response.json({ success: false, message: "Choose an image" }, { status: 400 });
  if (!TYPES.has(file.type)) return Response.json({ success: false, message: "Use a JPG, PNG, WebP or GIF image" }, { status: 400 });
  if (file.size > 10 * 1024 * 1024) return Response.json({ success: false, message: "Images must be under 10 MB" }, { status: 400 });

  const body = Buffer.from(await file.arrayBuffer());
  const key = await putFile(newKey("public", file.name || "image"), body, file.type);
  const url = publicUrl(key);
  await one("insert into cms_media (key, url, alt, title, mime, size) values ($1,$2,$3,$4,$5,$6) returning id", [
    key,
    url,
    String(form?.get("alt") ?? "").trim().slice(0, 300),
    file.name,
    file.type,
    body.length,
  ]);
  return Response.json({ success: true, url, fileName: file.name, size: body.length });
});
