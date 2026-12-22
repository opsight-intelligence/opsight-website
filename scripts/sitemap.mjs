// Generate public/sitemap.xml from src/pages and the indexed HTML files in
// public/ -- one <url> per page, the last commit date of its file as <lastmod>,
// priority by depth (home 1.0, product pages 0.9, the rest 0.7), and hreflang
// alternates for every page that exists in both English and Korean. Runs before
// every build (`prebuild`), so a page added under src/pages/ is in the sitemap
// without anyone editing XML. HTML files in public/ that carry a noindex robots
// tag (the redirect stubs, demo dashboards, the design sheet) are left out.
// The URL and XML logic is pure and lives in scripts/lib/sitemap-entries.mjs.
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { isIndexed, pageUrl, publicUrl, sitemapXml, withAlternates } from './lib/sitemap-entries.mjs';

const SITE = 'https://opsightintel.com';
const ROOT = new URL('..', import.meta.url).pathname;
const PAGES = join(ROOT, 'src', 'pages');
const PUBLIC = join(ROOT, 'public');

function walk(dir, ext) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full, ext) : full.endsWith(ext) ? [full] : [];
  });
}

function relPath(base, file) {
  return relative(base, file).split(sep).join('/');
}

function lastmod(file) {
  try {
    const out = execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: ROOT, encoding: 'utf8' }).trim();
    if (out) return out;
  } catch {
    // not a git checkout (a bare tarball build): fall back to today
  }
  return new Date().toISOString().slice(0, 10);
}

const pageEntries = walk(PAGES, '.astro').map((file) => ({ url: pageUrl(SITE, relPath(PAGES, file)), lastmod: lastmod(file) }));
const publicEntries = walk(PUBLIC, '.html')
  .filter((file) => isIndexed(readFileSync(file, 'utf8')))
  .map((file) => ({ url: publicUrl(SITE, relPath(PUBLIC, file)), lastmod: lastmod(file) }));

const entries = withAlternates(SITE, [...pageEntries, ...publicEntries].sort((a, b) => a.url.localeCompare(b.url)));

mkdirSync(PUBLIC, { recursive: true });
writeFileSync(join(PUBLIC, 'sitemap.xml'), sitemapXml(SITE, entries));
console.log(`sitemap: ${entries.length} url(s), ${publicEntries.length} from public/, ${entries.filter((e) => e.alternates.length).length} with hreflang alternates`);
