import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();

  // Force HTTPS in production
  if (process.env.NODE_ENV === 'production' && url.protocol === 'http:') {
    url.protocol = 'https:';
    return NextResponse.redirect(url, 301);
  }

  // Remove trailing slashes for SEO consistency
  if (url.pathname.endsWith('/') && url.pathname !== '/') {
    url.pathname = url.pathname.replace(/\/+$/, '');
    return NextResponse.redirect(url, 301);
  }

  // Handle common URL variations and redirects
  const redirects: Record<string, string> = {
    '/home': '/',
    '/index': '/',
    '/contact-us': '/contact',
    '/about-us': '/about',
    '/services': '/#services',
    '/products': '/#services',
    '/faq': '/#faq',
    '/faqs': '/#faq',
    '/pricing': '/contact',
    '/demo': '/contact',
    '/request-demo': '/contact',
  };

  if (redirects[url.pathname]) {
    url.pathname = redirects[url.pathname];
    return NextResponse.redirect(url, 301);
  }

  // Add security headers
  const response = NextResponse.next();

  // SEO and Security Headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()'
  );

  // Cache control for static assets
  if (url.pathname.startsWith('/_next/static/')) {
    response.headers.set(
      'Cache-Control',
      'public, max-age=31536000, immutable'
    );
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - robots.txt
     * - sitemap.xml
     * - llms.txt
     */
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|llms.txt|civ-logo.svg|opengraph-image|twitter-image).*)',
  ],
};
