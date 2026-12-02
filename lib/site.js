// Public-site facts shared by app/sitemap.js, app/robots.js and page
// metadata, so the sitemap, robots rules and canonical URLs cannot drift.
import { routing } from "@/i18n/routing";

// Canonical origin. Every canonical URL, hreflang link and sitemap entry uses
// it, whichever domain (vercel.app, preview) served the request.
export const SITE_URL = "https://www.vestorainvestment.com";
export const SITE_NAME = "Vestora";

// Path for a locale with next-intl's "as-needed" prefix: the default locale
// has no prefix ("/"), the others do ("/es", "/pt-BR", ...).
export function localePath(locale, path = "/") {
  const suffix = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? path : `/${locale}${suffix}`;
}

// hreflang alternates for a localized public path, plus x-default.
export function languageAlternates(path = "/") {
  const languages = Object.fromEntries(routing.locales.map((locale) => [locale, localePath(locale, path)]));
  return { ...languages, "x-default": localePath(routing.defaultLocale, path) };
}

// Public pages for the sitemap. lastModified is the date the page's content
// last changed (update it when the page changes), not the build time.
export const PUBLIC_PAGES = [
  { path: "/", localized: true, lastModified: "2026-11-21", changeFrequency: "weekly", priority: 1 },
  { path: "/security", localized: false, lastModified: "2026-09-07", changeFrequency: "monthly", priority: 0.6 },
  { path: "/status", localized: false, lastModified: "2026-09-07", changeFrequency: "daily", priority: 0.3 },
];

// Private or authenticated areas: never in the sitemap, disallowed in
// robots.txt. Customer pages live under every locale prefix as well.
export const PRIVATE_PATHS = ["/api/", "/admin", "/login", "/signup", "/callback", "/forgot-password", "/reset-password"];
export const CUSTOMER_APP_PATHS = ["/dashboard", "/deposit", "/withdraw", "/wallet", "/portfolio", "/referrals", "/settings", "/markets"];
