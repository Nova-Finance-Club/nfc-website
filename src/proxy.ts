import { NextResponse, type NextRequest } from "next/server";

// Language routing. Pages live under app/[lang]/, but English is served at
// the root: "/about" is rewritten (invisibly) to "/en/about", while
// Portuguese keeps its visible "/pt" prefix. See src/lib/i18n.ts.
//
// - "/en/..." typed by hand redirects to the unprefixed URL (one canonical
//   address per page).
// - Unprefixed URLs are always English: the site opens in English for
//   everyone, and Portuguese is only ever reached through a /pt URL (the
//   toggle, or a shared /pt link). An "nfc-lang" cookie left by an older
//   version of the toggle is ignored.
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except Next internals, API routes and files with an
  // extension (images, icon.png, sitemap.xml, robots.txt, ...).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
