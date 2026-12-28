// Pure sitemap logic: page files and public HTML files to URLs, the hreflang
// alternates that pair an English page with its Korean mirror, and the XML.
// scripts/sitemap.mjs does the file walking and git lookups and passes plain
// strings in; nothing here touches the filesystem, so tests/ can run it alone.

/** Locales that carry a mirror under /<locale>/; English is unprefixed (src/i18n/common.ts). */
export const PREFIXED_LOCALES = ['ko'];
/** The locale of an unprefixed path, also the x-default target. */
export const DEFAULT_LOCALE = 'en';
/** Priority by kind of page: the home pages, the product pages, everything else. */
export const PRIORITY = { home: '1.0', product: '0.9', other: '0.7' };
const PRODUCT_PAGE = /\/(ko\/)?(fraud|procurement|vessels|defence|pf|manufacturing|opsentry)$/;
/** A page that asks not to be indexed (the redirect stubs, demo dashboards, the design sheet). */
const NOINDEX = /<meta\s+name="robots"\s+content="[^"]*noindex/i;

/** URL of a page file, given its path relative to src/pages with forward slashes. */
export function pageUrl(site, rel) {
  const bare = rel.replace(/\.astro$/, '');
  const path = bare === 'index' ? '' : bare.replace(/\/index$/, '/');
  return path === '' ? `${site}/` : `${site}/${path}`;
}

/** URL of an HTML file under public/, given its path relative to public/ with forward slashes. */
export function publicUrl(site, rel) {
  if (rel === 'index.html') return `${site}/`;
  if (rel.endsWith('/index.html')) return `${site}/${rel.slice(0, -'index.html'.length)}`;
  return `${site}/${rel}`;
}

/** True when an HTML document does not carry a noindex robots meta tag. */
export function isIndexed(html) {
  return !NOINDEX.test(html);
}

/** The locale and the locale-less path of a URL on the site. */
export function splitLocale(site, url) {
  const path = url.slice(site.length) || '/';
  for (const loc of PREFIXED_LOCALES) {
    if (path === `/${loc}` || path === `/${loc}/`) return { locale: loc, path: '/' };
    if (path.startsWith(`/${loc}/`)) return { locale: loc, path: path.slice(loc.length + 1) };
  }
  return { locale: DEFAULT_LOCALE, path };
}

/** The sitemap priority of a URL. */
export function priority(site, url) {
  const path = url.slice(site.length);
  if (path === '/' || path === '/ko/') return PRIORITY.home;
  return PRODUCT_PAGE.test(path) ? PRIORITY.product : PRIORITY.other;
}

/**
 * Attach hreflang alternates: entries whose locale-less paths match form a group,
 * and every member of a group of two or more lists the whole group plus x-default
 * (the English URL). A page that exists in one locale only gets no alternates.
 */
export function withAlternates(site, entries) {
  const groups = new Map();
  for (const e of entries) {
    const { locale, path } = splitLocale(site, e.url);
    if (!groups.has(path)) groups.set(path, []);
    groups.get(path).push({ locale, url: e.url });
  }
  return entries.map((e) => {
    const group = groups.get(splitLocale(site, e.url).path);
    if (group.length < 2) return { ...e, alternates: [] };
    const sorted = [...group].sort((a, b) => a.locale.localeCompare(b.locale));
    const fallback = group.find((g) => g.locale === DEFAULT_LOCALE);
    const alternates = sorted.map((g) => ({ hreflang: g.locale, href: g.url }));
    if (fallback) alternates.push({ hreflang: 'x-default', href: fallback.url });
    return { ...e, alternates };
  });
}

/** The sitemap XML for entries of { url, lastmod, alternates }. */
export function sitemapXml(site, entries) {
  const body = entries.map((e) => {
    const links = (e.alternates || []).map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('');
    return `  <url>\n    <loc>${e.url}</loc>${links}\n    <lastmod>${e.lastmod}</lastmod>\n    <priority>${priority(site, e.url)}</priority>\n  </url>`;
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...body,
    '</urlset>',
    '',
  ].join('\n');
}
