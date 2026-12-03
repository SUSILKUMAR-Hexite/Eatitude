import { requireUser } from "@/lib/cms/auth";
import { query } from "@/lib/cms/db";
import { usingS3 } from "@/lib/cms/storage";
import type { MediaRow } from "../actions";
import { MediaLibrary } from "./MediaLibrary";

export const metadata = { title: "Media library · Eatitude Admin" };

export default async function Media() {
  await requireUser();
  const items = await query<MediaRow>("select * from cms_media order by created_at desc, id desc limit 1000");
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Media library</h1>
          <p>Images used on the website and in blog posts. {usingS3() ? "Stored on Amazon S3." : "Stored on this server (S3 not configured)."}</p>
        </div>
      </div>
      <MediaLibrary initial={JSON.parse(JSON.stringify(items))} />
    </>
  );
}
