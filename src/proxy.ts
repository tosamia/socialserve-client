import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Next.js 16 proxy (renamed from middleware). This is an optimistic cookie-only check
// for fast redirects. Real auth protection must still happen server-side in pages/layouts
// using auth.api.getSession({ headers: await headers() }).
export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/create-event", "/manage-events", "/joined-events", "/profile"],
};
