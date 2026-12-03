"use server";

import crypto from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { query, one, tx } from "@/lib/cms/db";
import { CMS_TAG } from "@/lib/cms/content";
import { currentUser, endOtherSessions, hashPassword, passwordProblem, verifyPassword, type Role } from "@/lib/cms/auth";
import { putFile, newKey, publicUrl, deleteFile } from "@/lib/cms/storage";
import { sendMail, smtpConfigured } from "@/lib/cms/mail";
import {
  listByKey,
  pageBySlug,
  sanitizeInline,
  sanitizeSvg,
  sectionsToBlocks,
  slugify,
  type PostSection,
} from "@/lib/cms/schema";

export type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const fail = (error: string): { ok: false; error: string } => ({ ok: false, error });

async function guard(role?: Role) {
  const user = await currentUser();
  if (!user) throw new Error("Your session has expired. Sign in again.");
  if (role === "admin" && user.role !== "admin") throw new Error("Only admins can do this.");
  return user;
}

const wrap = async <T extends object>(fn: () => Promise<Result<T>>): Promise<Result<T>> => {
  try {
    return await fn();
  } catch (e) {
    console.error("[admin action]", e);
    return fail(e instanceof Error ? e.message : "Something went wrong");
  }
};

/** Make saved content visible on the site right away. */
const publish = () => {
  updateTag(CMS_TAG);
  revalidatePath("/", "layout");
};

/* ---------- lists ---------- */

export async function saveList(key: string, items: Record<string, unknown>[]): Promise<Result> {
  return wrap(async () => {
    const user = await guard();
    const def = listByKey(key);
    if (!def) return fail("Unknown list");
    if (!Array.isArray(items) || items.length > 200) return fail("Invalid items");

    const clean = items.map((raw, i) => {
      const item: Record<string, unknown> = { ...(def.defaults ?? {}) };
      for (const f of def.fields) {
        const v = raw[f.name];
        switch (f.type) {
          case "number":
            item[f.name] = v === "" || v == null ? null : Number(v);
            if (f.required && !Number.isFinite(item[f.name])) throw new Error(`Item ${i + 1}: ${f.label} must be a number`);
            break;
          case "svg":
            item[f.name] = sanitizeSvg(String(v ?? ""));
            break;
          case "image": {
            const img = (v ?? {}) as { link?: string; altText?: string; title?: string };
            item[f.name] = { link: String(img.link ?? ""), altText: String(img.altText ?? ""), title: String(img.title ?? img.altText ?? "") };
            if (f.required && !img.link) throw new Error(`Item ${i + 1}: choose a ${f.label.toLowerCase()}`);
            break;
          }
          case "url": {
            const s = String(v ?? "").trim();
            if (s && !/^(https?:\/\/|\/)/.test(s)) throw new Error(`Item ${i + 1}: ${f.label} must start with https:// or /`);
            item[f.name] = s || null;
            break;
          }
          case "richline":
            item[f.name] = sanitizeInline(String(v ?? "")).replace(/<br>/g, "<br/>");
            break;
          case "select":
            item[f.name] = f.options?.some((o) => o.value === v) ? v : f.options?.[0]?.value;
            break;
          default:
            item[f.name] = String(v ?? "").trim();
        }
        if (f.required && (item[f.name] === "" || item[f.name] == null)) throw new Error(`Item ${i + 1}: ${f.label} is required`);
      }
      return item;
    });

    const [a, b, c] = def.path;
    await query(
      `insert into cms_content (key, data, updated_at, updated_by) values ($1, $2, now(), $3)
       on conflict (key) do update set data = excluded.data, updated_at = now(), updated_by = excluded.updated_by`,
      [`options:${key}`, JSON.stringify({ [a]: { [b]: { [c]: clean } } }), user.id],
    );
    publish();
    return { ok: true };
  });
}

/* ---------- page text ---------- */

export type BlockEdit = { clientId: string; content?: string; url?: string; alt?: string };

export async function savePage(slug: string, edits: BlockEdit[]): Promise<Result> {
  return wrap(async () => {
    const user = await guard();
    const page = pageBySlug(slug);
    if (!page) return fail("Unknown page");
    const key = `page:${page.uri}`;
    await tx(async (c) => {
      const row = (await c.query("select data from cms_content where key = $1 for update", [key])).rows[0];
      if (!row) throw new Error("Page not found");
      const data = row.data as { editorBlocks: { clientId: string; type: string; attributes?: Record<string, unknown> }[] };
      const byId = new Map(edits.map((e) => [e.clientId, e]));
      for (const b of data.editorBlocks) {
        const e = byId.get(b.clientId);
        if (!e) continue;
        b.attributes ??= {};
        if (e.content !== undefined && (b.type === "CoreHeading" || b.type === "CoreParagraph")) b.attributes.content = sanitizeInline(e.content);
        if (b.type === "CoreImage") {
          if (e.url !== undefined) b.attributes.url = String(e.url);
          if (e.alt !== undefined) b.attributes.alt = String(e.alt);
        }
      }
      await c.query("update cms_content set data = $2, updated_at = now(), updated_by = $3 where key = $1", [key, JSON.stringify(data), user.id]);
    });
    publish();
    return { ok: true };
  });
}

/* ---------- blog ---------- */

export type PostInput = {
  id?: number;
  title: string;
  slug: string;
  status: "draft" | "publish";
  date: string; // yyyy-mm-ddThh:mm (local time of the editor)
  excerpt: string;
  featuredImage: { sourceUrl: string; altText: string } | null;
  seo: { title: string; metaDesc: string; metaKeywords: string };
  categoryIds: number[];
  sections: PostSection[];
};

export async function savePost(input: PostInput): Promise<Result<{ id: number; slug: string }>> {
  return wrap(async () => {
    await guard();
    const title = input.title.trim();
    if (!title) return fail("Add a title");
    const slug = slugify(input.slug || title);
    if (!slug) return fail("Add a URL slug");
    // The editor shows India time (yyyy-mm-ddThh:mm); the server may run in UTC.
    const date = input.date ? new Date(/[zZ]|[+-]\d\d:\d\d$/.test(input.date) ? input.date : `${input.date}:00+05:30`) : new Date();
    if (Number.isNaN(date.getTime())) return fail("Invalid publish date");
    const blocks = sectionsToBlocks(input.sections ?? [], () => crypto.randomUUID());
    const seo = {
      title: input.seo.title.trim().slice(0, 200),
      metaDesc: input.seo.metaDesc.trim().slice(0, 400),
      metaKeywords: input.seo.metaKeywords.trim().slice(0, 300),
    };
    const fi = input.featuredImage?.sourceUrl ? { sourceUrl: input.featuredImage.sourceUrl, altText: input.featuredImage.altText ?? "", title: "" } : null;
    const cats = (input.categoryIds ?? []).filter(Number.isInteger);
    const params = [slug, title, input.status === "publish" ? "publish" : "draft", date, input.excerpt.trim(), fi && JSON.stringify(fi), JSON.stringify(seo), cats, JSON.stringify(blocks)];
    const row = input.id
      ? await one<{ id: number }>(
          `update cms_posts set slug=$1, title=$2, status=$3, date_gmt=$4, modified_gmt=now(), excerpt=$5, featured_image=$6, seo=$7, category_ids=$8, blocks=$9
           where id = $10 returning id`,
          [...params, input.id],
        )
      : await one<{ id: number }>(
          `insert into cms_posts (slug, title, status, date_gmt, modified_gmt, excerpt, featured_image, seo, category_ids, blocks)
           values ($1,$2,$3,$4,now(),$5,$6,$7,$8,$9) returning id`,
          params,
        );
    if (!row) return fail("Post not found");
    publish();
    return { ok: true, id: row.id, slug };
  });
}

export async function deletePost(id: number): Promise<Result> {
  return wrap(async () => {
    await guard();
    await query("delete from cms_posts where id = $1", [id]);
    publish();
    return { ok: true };
  });
}

export async function saveCategory(input: { id?: number; name: string; slug?: string }): Promise<Result> {
  return wrap(async () => {
    await guard();
    const name = input.name.trim();
    if (!name) return fail("Add a name");
    const slug = slugify(input.slug || name);
    if (input.id) await query("update cms_categories set name=$1, slug=$2 where id=$3", [name, slug, input.id]);
    else await query("insert into cms_categories (name, slug) values ($1, $2)", [name, slug]);
    publish();
    return { ok: true };
  });
}

export async function deleteCategory(id: number): Promise<Result> {
  return wrap(async () => {
    await guard();
    await tx(async (c) => {
      await c.query("update cms_posts set category_ids = array_remove(category_ids, $1)", [id]);
      await c.query("delete from cms_categories where id = $1", [id]);
    });
    publish();
    return { ok: true };
  });
}

/* ---------- media ---------- */

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};
export type MediaRow = { id: number; key: string; url: string; alt: string; title: string; mime: string | null; size: number | null; created_at: string };

export async function uploadMedia(form: FormData): Promise<Result<{ media: MediaRow }>> {
  return wrap(async () => {
    await guard();
    const file = form.get("file");
    if (!(file instanceof File) || !file.size) return fail("Choose an image");
    if (!IMAGE_TYPES[file.type]) return fail("Use a JPG, PNG, WebP, GIF, AVIF or SVG image");
    if (file.size > 8 * 1024 * 1024) return fail("Images must be under 8 MB");
    let body = Buffer.from(await file.arrayBuffer());
    if (file.type === "image/svg+xml") {
      const clean = sanitizeSvg(body.toString("utf8"));
      if (!clean) return fail("That SVG could not be read");
      body = Buffer.from(clean);
    }
    const key = await putFile(newKey("public", file.name), body, file.type);
    const alt = String(form.get("alt") ?? "").trim();
    const media = await one<MediaRow>(
      "insert into cms_media (key, url, alt, title, mime, size) values ($1,$2,$3,$4,$5,$6) returning *",
      [key, publicUrl(key), alt, file.name, file.type, body.length],
    );
    return { ok: true, media: media! };
  });
}

export async function listMedia(): Promise<MediaRow[]> {
  await guard();
  return query<MediaRow>("select * from cms_media order by created_at desc, id desc limit 500");
}

export async function updateMedia(id: number, alt: string): Promise<Result> {
  return wrap(async () => {
    await guard();
    await query("update cms_media set alt = $2 where id = $1", [id, alt.trim()]);
    return { ok: true };
  });
}

export async function deleteMedia(id: number): Promise<Result> {
  return wrap(async () => {
    await guard();
    const m = await one<MediaRow>("select * from cms_media where id = $1", [id]);
    if (!m) return { ok: true };
    // Refuse to delete an image that the site still shows.
    const used = await one<{ n: number }>(
      `select (select count(*) from cms_content where data::text like '%' || $1 || '%')
            + (select count(*) from cms_posts where blocks::text like '%' || $1 || '%' or featured_image::text like '%' || $1 || '%') as n`,
      [m.url],
    );
    if (Number(used?.n) > 0) return fail("This image is used on the site. Replace it there first.");
    await deleteFile(m.key);
    await query("delete from cms_media where id = $1", [id]);
    return { ok: true };
  });
}

/* ---------- leads ---------- */

export async function updateLead(id: number, status: string, notes: string): Promise<Result> {
  return wrap(async () => {
    await guard();
    if (!["new", "contacted", "closed", "spam"].includes(status)) return fail("Invalid status");
    await query("update cms_leads set status = $2, notes = $3 where id = $1", [id, status, notes.slice(0, 5000)]);
    revalidatePath("/admin/leads");
    return { ok: true };
  });
}

export async function deleteLead(id: number): Promise<Result> {
  return wrap(async () => {
    await guard("admin");
    const lead = await one<{ files: { key: string }[] }>("select files from cms_leads where id = $1", [id]);
    for (const f of lead?.files ?? []) await deleteFile(f.key);
    await query("delete from cms_leads where id = $1", [id]);
    revalidatePath("/admin/leads");
    return { ok: true };
  });
}

/* ---------- settings ---------- */

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function saveNotifyEmails(emails: string[]): Promise<Result> {
  return wrap(async () => {
    await guard("admin");
    const list = [...new Set(emails.map((e) => e.trim().toLowerCase()).filter(Boolean))];
    const bad = list.find((e) => !EMAIL.test(e));
    if (bad) return fail(`Not a valid email: ${bad}`);
    if (list.length > 10) return fail("Up to 10 addresses");
    await query(
      "insert into cms_settings (key, value) values ('notifyEmails', $1) on conflict (key) do update set value = excluded.value",
      [JSON.stringify(list)],
    );
    return { ok: true };
  });
}

export async function sendTestEmail(): Promise<Result> {
  return wrap(async () => {
    const user = await guard("admin");
    if (!smtpConfigured()) return fail("SMTP is not set up on the server (SMTP_HOST, SMTP_USER, SMTP_PASS).");
    const to = (await one<{ value: string[] }>("select value from cms_settings where key = 'notifyEmails'"))?.value ?? [];
    await sendMail({
      to: to.length ? to : [user.email],
      subject: "Eatitude website: test email",
      text: "SMTP works. New enquiries and job applications will arrive like this.",
      html: "<p>SMTP works. New enquiries and job applications will arrive like this.</p>",
    });
    return { ok: true };
  });
}

/* ---------- users ---------- */

export async function saveUser(input: { id?: number; email: string; name: string; role: Role; active: boolean; password?: string }): Promise<Result> {
  return wrap(async () => {
    const me = await guard("admin");
    const email = input.email.trim().toLowerCase();
    if (!EMAIL.test(email)) return fail("Enter a valid email");
    const role: Role = input.role === "admin" ? "admin" : "editor";
    if (input.id === me.id && (role !== "admin" || !input.active)) return fail("You can't remove your own admin access.");
    if (input.password) {
      const p = passwordProblem(input.password);
      if (p) return fail(p);
    }
    if (input.id) {
      await query("update cms_users set email=$1, name=$2, role=$3, active=$4 where id=$5", [email, input.name.trim(), role, input.active, input.id]);
      if (input.password) {
        await query("update cms_users set password_hash=$2 where id=$1", [input.id, await hashPassword(input.password)]);
        await query("delete from cms_sessions where user_id = $1", [input.id]);
      }
      if (!input.active) await query("delete from cms_sessions where user_id = $1", [input.id]);
    } else {
      if (!input.password) return fail("Set a password for the new user");
      await query("insert into cms_users (email, name, password_hash, role, active) values ($1,$2,$3,$4,$5)", [
        email,
        input.name.trim(),
        await hashPassword(input.password),
        role,
        input.active,
      ]);
    }
    revalidatePath("/admin/users");
    return { ok: true };
  }).catch(() => fail("Could not save the user"));
}

export async function deleteUser(id: number): Promise<Result> {
  return wrap(async () => {
    const me = await guard("admin");
    if (id === me.id) return fail("You can't delete yourself.");
    await query("delete from cms_users where id = $1", [id]);
    revalidatePath("/admin/users");
    return { ok: true };
  });
}

export async function changePassword(current: string, next: string): Promise<Result> {
  return wrap(async () => {
    const me = await guard();
    const row = await one<{ password_hash: string }>("select password_hash from cms_users where id = $1", [me.id]);
    if (!row || !(await verifyPassword(current, row.password_hash))) return fail("Current password is wrong");
    const p = passwordProblem(next);
    if (p) return fail(p);
    await query("update cms_users set password_hash = $2 where id = $1", [me.id, await hashPassword(next)]);
    await endOtherSessions(me.id);
    return { ok: true };
  });
}
