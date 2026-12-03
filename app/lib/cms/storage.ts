import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

/**
 * File storage: Amazon S3 (or any S3-compatible service) when S3_BUCKET is set,
 * otherwise a local folder (.data/uploads) for development.
 *
 * Keys starting with "public/" are site images (served directly from S3 /
 * the /media route). Keys starting with "private/" (job applicants' files) are
 * only readable by signed-in admins through /api/admin/files/....
 */
const BUCKET = process.env.S3_BUCKET || "";
const REGION = process.env.S3_REGION || "ap-south-1";
const LOCAL_DIR = path.join(process.cwd(), ".data", "uploads");

export const usingS3 = () => !!BUCKET;

let client: S3Client | null = null;
const s3 = () =>
  (client ??= new S3Client({
    region: REGION,
    endpoint: process.env.S3_ENDPOINT || undefined,
    forcePathStyle: !!process.env.S3_ENDPOINT,
    credentials:
      process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY
        ? { accessKeyId: process.env.S3_ACCESS_KEY_ID, secretAccessKey: process.env.S3_SECRET_ACCESS_KEY }
        : undefined,
  }));

/** Public URL of a "public/..." key. */
export const publicUrl = (key: string) => {
  if (!usingS3()) return `/media/${key.replace(/^public\//, "")}`;
  const base = process.env.S3_PUBLIC_URL || `https://${BUCKET}.s3.${REGION}.amazonaws.com`;
  return `${base.replace(/\/$/, "")}/${key}`;
};

const safeName = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[^\w.\-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(-80) || "file";

/** A fresh, collision-free key: public/2026/12/ab12cd-photo.jpg */
export const newKey = (visibility: "public" | "private", filename: string) => {
  const d = new Date();
  return `${visibility}/${d.getUTCFullYear()}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${crypto.randomBytes(4).toString("hex")}-${safeName(filename)}`;
};

const localPath = (key: string) => {
  const p = path.join(LOCAL_DIR, key);
  if (!p.startsWith(LOCAL_DIR)) throw new Error("bad key");
  return p;
};

export async function putFile(key: string, body: Buffer, contentType: string) {
  if (usingS3()) {
    await s3().send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: body,
        ContentType: contentType,
        CacheControl: key.startsWith("public/") ? "public, max-age=31536000, immutable" : "private, no-store",
      }),
    );
  } else {
    const p = localPath(key);
    await fs.mkdir(path.dirname(p), { recursive: true });
    await fs.writeFile(p, body);
  }
  return key;
}

export async function getFile(key: string): Promise<{ body: Buffer; contentType?: string } | null> {
  try {
    if (usingS3()) {
      const out = await s3().send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
      const bytes = await out.Body?.transformToByteArray();
      return bytes ? { body: Buffer.from(bytes), contentType: out.ContentType } : null;
    }
    return { body: await fs.readFile(localPath(key)) };
  } catch {
    return null;
  }
}

export async function deleteFile(key: string) {
  try {
    if (usingS3()) await s3().send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
    else await fs.unlink(localPath(key));
  } catch {
    /* already gone */
  }
}

export const MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  avif: "image/avif",
  pdf: "application/pdf",
};
export const mimeOf = (name: string) => MIME[name.split(".").pop()?.toLowerCase() ?? ""] ?? "application/octet-stream";
