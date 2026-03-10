import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(req: NextRequest) {

  const token = req.cookies.get("admin_token")
  const path = req.nextUrl.pathname

  const isLoginPage = path === "/admin"

  if (!token && path.startsWith("/admin") && !isLoginPage) {
    return NextResponse.redirect(new URL("/admin", req.url))
  }

  if (token && isLoginPage) {
    return NextResponse.redirect(new URL("/admin/tools", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*", "/admin"]
}