import { logout } from "@/lib/cms/auth";

export async function POST() {
  await logout();
  return Response.json({ success: true });
}
