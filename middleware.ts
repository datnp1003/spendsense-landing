import { NextRequest, NextResponse } from 'next/server';
import { locales, getDefaultLocale } from '@/lib/i18n';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, favicon, sitemap, robots
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico' ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/og-image.png' ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|ico|webp)$/)
  ) {
    return NextResponse.next();
  }

  // Check if pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return NextResponse.next();

  // Detect from Accept-Language header
  const acceptLang = request.headers.get('accept-language');
  let locale = getDefaultLocale();

  if (acceptLang) {
    const preferred = acceptLang.split(',')[0]?.split(';')[0]?.trim();
    if (preferred?.startsWith('en')) locale = 'en';
    else if (preferred?.startsWith('vi')) locale = 'vi';
  }

  // Redirect to /vi or /en
  const newUrl = new URL(`/${locale}${pathname === '/' ? '' : pathname}`, request.url);
  return NextResponse.redirect(newUrl);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|sitemap.xml|robots.txt|og-image.png).*)'],
};
