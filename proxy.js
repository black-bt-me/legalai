import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

let locales = ['en', 'ar', 'fr', 'es', 'de', 'pt', 'ru', 'zh', 'nl', 'pl', 'sv', 'et']
let defaultLocale = 'en'

// Get the preferred locale
function getLocale(request) {
  const headers = request.headers
  const languages = new Negotiator({ headers }).languages()
  
  // Filter out invalid language tags
  const validLanguages = languages.filter(lang => lang && typeof lang === 'string' && lang !== '*')
  
  if (validLanguages.length === 0) {
    return defaultLocale
  }
  
  return match(validLanguages, locales, defaultLocale)
}

export function proxy(request) {
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return

  const locale = getLocale(request)
  request.nextUrl.pathname = `/${locale}${pathname}`
  
  return Response.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    // Skip all internal paths (_next) and static files
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}