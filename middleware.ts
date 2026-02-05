import { NextRequest, NextResponse } from "next/server";
import { i18nConfig, isValidLocale, type Locale } from "@/lib/i18n";

function getPreferredLocale(request: NextRequest): Locale {
  // Check Accept-Language header
  const acceptLanguage = request.headers.get("Accept-Language");

  if (acceptLanguage) {
    // Parse Accept-Language header and find best match
    const languages = acceptLanguage
      .split(",")
      .map((lang) => {
        const [code, qValue] = lang.trim().split(";q=");
        return {
          code: code.split("-")[0].toLowerCase(), // Get primary language code
          q: qValue ? parseFloat(qValue) : 1,
        };
      })
      .sort((a, b) => b.q - a.q);

    for (const { code } of languages) {
      if (isValidLocale(code)) {
        return code;
      }
    }
  }

  return i18nConfig.defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, api routes, admin routes, and internal Next.js routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/static") ||
    pathname.includes(".") // Static files like favicon.ico, robots.txt
  ) {
    return NextResponse.next();
  }

  // Check if pathname has a valid locale prefix
  const pathnameLocale = pathname.split("/")[1];

  if (isValidLocale(pathnameLocale)) {
    // Locale is valid, proceed
    return NextResponse.next();
  }

  // No valid locale in path, redirect to preferred locale
  const locale = getPreferredLocale(request);

  // Build the new URL with locale prefix
  const newUrl = new URL(`/${locale}${pathname}`, request.url);
  newUrl.search = request.nextUrl.search;

  return NextResponse.redirect(newUrl);
}

export const config = {
  // Match all paths except static files, api, and admin routes
  matcher: ["/((?!api|admin|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
