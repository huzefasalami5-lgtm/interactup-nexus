import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const HOME_ALIASES = new Set([
  "/home",
  "/index",
  "/index.html",
  "/default.html",
  "/m",
  "/mobile",
]);

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Skip Next.js internals and static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images/") ||
    pathname === "/icon.svg" ||
    pathname === "/opengraph-image" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  // Strip accidental encoded trailing/leading spaces (common from mobile copy-paste)
  let decodedTrimmed = pathname.trim();
  try {
    decodedTrimmed = decodeURIComponent(pathname).trim();
  } catch {
    decodedTrimmed = pathname.trim();
  }
  const normalized = decodedTrimmed.toLowerCase();

  if (HOME_ALIASES.has(normalized)) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = search;
    return NextResponse.redirect(url, 308);
  }

  if (pathname !== normalized && normalized.startsWith("/")) {
    const url = request.nextUrl.clone();
    url.pathname = normalized;
    url.search = search;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image).*)"],
};
