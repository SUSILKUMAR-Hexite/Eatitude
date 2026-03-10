import { cookies } from "next/headers"

export async function POST() {
    const existingCookie = await cookies();

    existingCookie.delete("admin_token")

  return Response.json({ success: true })
}