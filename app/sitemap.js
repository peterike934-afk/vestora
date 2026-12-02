import { routing } from "@/i18n/routing";
import { SITE_URL, PUBLIC_PAGES, localePath, languageAlternates } from "@/lib/site";

// /sitemap.xml: public pages only (see lib/site.js). A localized page gets
// one entry per locale, each listing all language versions (hreflang).
export default function sitemap() {
  const absolute = (path) => `${SITE_URL}${path === "/" ? "" : path}`;
  const absoluteAlternates = (path) =>
    Object.fromEntries(Object.entries(languageAlternates(path)).map(([lang, p]) => [lang, absolute(p)]));

  return PUBLIC_PAGES.flatMap(({ path, localized, lastModified, changeFrequency, priority }) => {
    const common = { lastModified: new Date(`${lastModified}T00:00:00Z`), changeFrequency, priority };
    if (!localized) return [{ url: absolute(path), ...common }];
    const languages = absoluteAlternates(path);
    return routing.locales.map((locale) => ({
      url: absolute(localePath(locale, path)),
      ...common,
      alternates: { languages },
    }));
  });
}
