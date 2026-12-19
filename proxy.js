import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;
  const isAdminPath = pathname === "/admin" || pathname.startsWith("/admin/");

  if (!token || !process.env.TOKEN_SECRET) {
    const response = NextResponse.redirect(new URL("/Login", request.url));
    response.cookies.delete("token");
    return response;
  }

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
    const isAdmin =
      typeof decoded === "object" && decoded !== null && decoded.isAdmin === true;

    if (isAdminPath && !isAdmin) {
      return NextResponse.redirect(new URL("/Dashboard", request.url));
    }

    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/Login", request.url));
    response.cookies.delete("token");
    return response;
  }
}

export const config = {
  matcher: ["/admin/:path*", "/Dashboard/:path*", "/profile/:path*"],
};
