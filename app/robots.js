import { routing } from "@/i18n/routing";
import { SITE_URL, PRIVATE_PATHS, CUSTOMER_APP_PATHS } from "@/lib/site";

// /robots.txt: everything public may be crawled; private and authenticated
// areas are disallowed, including customer pages under each locale prefix
// (/dashboard and /es/dashboard, ...). Never disallows "/" itself.
//
// No explicit "Allow: /": anything not disallowed may be crawled, and Next
// writes Allow lines before Disallow lines, which crawlers that apply the
// first matching rule (rather than Google's most specific rule) would read
// as "allow everything".
export default function robots() {
  const localizedCustomerPaths = routing.locales
    .filter((locale) => locale !== routing.defaultLocale)
    .flatMap((locale) => CUSTOMER_APP_PATHS.map((path) => `/${locale}${path}`));

  return {
    rules: [
      {
        userAgent: "*",
        disallow: [...PRIVATE_PATHS, ...CUSTOMER_APP_PATHS, ...localizedCustomerPaths],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
