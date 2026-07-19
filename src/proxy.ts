import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { USER_COOKIE } from "@/lib/constants";

export function proxy(request: NextRequest) {
  const userId = request.cookies.get(USER_COOKIE)?.value;
  if (!userId && !request.nextUrl.pathname.startsWith("/welcome")) {
    const url = request.nextUrl.clone();
    url.pathname = "/welcome";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
