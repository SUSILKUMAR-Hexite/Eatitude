import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

// Called by a WordPress publish webhook so edits go live immediately instead of
// waiting for the 5-minute cache. Requires REVALIDATE_SECRET in the environment.
//
// POST /api/revalidate
// Header:  x-revalidate-secret: <REVALIDATE_SECRET>
// Body:    { "path": "/blog/educational/my-post" }   (optional; omit to refresh the whole site)
export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const provided =
    request.headers.get("x-revalidate-secret") ?? request.nextUrl.searchParams.get("secret");

  if (!secret || provided !== secret) {
    return NextResponse.json({ revalidated: false, message: "Invalid secret" }, { status: 401 });
  }

  let path: string | undefined;
  try {
    const body = await request.json();
    if (typeof body?.path === "string" && body.path.startsWith("/")) path = body.path;
  } catch {
    // No JSON body: revalidate everything.
  }

  if (path) {
    revalidatePath(path);
    // Listing pages that show posts.
    revalidatePath("/blogs", "layout");
    revalidatePath("/blog", "layout");
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
  } else {
    revalidatePath("/", "layout");
  }

  return NextResponse.json({ revalidated: true, path: path ?? "all", now: Date.now() });
}
