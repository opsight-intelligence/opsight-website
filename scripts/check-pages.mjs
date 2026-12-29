// Check the built site for the wave-4 rules (runs in `postbuild` after
// check-dist): every indexed page carries valid Organization and WebSite
// JSON-LD and each product page a Service block; /pricing shows no number and
// no OpSentry; each operator setting (Naver tag, Daum robots line, Cloudflare
// beacon, booking button, brief forms) is rendered exactly when it is filled,
// read the way Astro reads it (vite's loadEnv: .env files plus the process
// environment); the brief consent box is unticked and required; and no page
// carries a forbidden word. Exits 1 with the list of failures.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { loadEnv } from 'vite';
import { codeSetting, daumRobotsLine, linkSetting } from '../src/lib/settings.ts';
import { checkConsentBox, checkForbidden, checkJsonLd, checkPricing, checkToggle } from './lib/page-checks.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const MODE = 'production';
const ENV_PREFIX = 'PUBLIC_';
const LOCALE_DIRS = ['', 'ko/'];
const PRODUCTS = ['fraud', 'procurement', 'vessels', 'defence', 'pf', 'manufacturing', 'opsentry'];
const BRIEF_PRODUCTS = { fraud: 'PUBLIC_BRIEF_FRAUD_URL', procurement: 'PUBLIC_BRIEF_PROCUREMENT_URL' };
const NEW_PAGES = ['pricing', 'security', 'privacy'];

const env = loadEnv(MODE, ROOT, ENV_PREFIX);
const on = {
  naver: Boolean(codeSetting(env.PUBLIC_NAVER_SITE_VERIFICATION)),
  daum: daumRobotsLine(env.PUBLIC_DAUM_SITE_VERIFICATION),
  analytics: Boolean(codeSetting(env.PUBLIC_CF_ANALYTICS_TOKEN)),
  booking: Boolean(linkSetting(env.PUBLIC_BOOKING_URL)),
};

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith('.html') ? [full] : [];
  });
}

function page(path) {
  const file = join(DIST, path, 'index.html');
  return existsSync(file) ? readFileSync(file, 'utf8') : null;
}

const failures = [];
const add = (name, list) => list.forEach((f) => failures.push(`${name}: ${f}`));

for (const file of walk(DIST)) {
  const html = readFileSync(file, 'utf8');
  const name = relative(DIST, file).split(sep).join('/');
  add(name, checkForbidden(html));
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/.test(html)) continue;
  add(name, checkJsonLd(html, ['Organization', 'WebSite']));
  add(name, checkToggle(html, on.naver, /name="naver-site-verification"/, 'Naver verification tag'));
  add(name, checkToggle(html, on.analytics, /static\.cloudflareinsights\.com/, 'Cloudflare analytics beacon'));
  if (/class="contact-panel"/.test(html)) add(name, checkToggle(html, on.booking, /\bdata-booking\b/, 'booking button'));
  else if (/\bdata-booking\b/.test(html)) failures.push(`${name}: booking button outside a contact panel`);
}

for (const dir of LOCALE_DIRS) {
  for (const p of [...PRODUCTS, ...NEW_PAGES]) {
    if (page(`${dir}${p}`) === null) failures.push(`${dir}${p}: page missing`);
  }
  for (const p of PRODUCTS) {
    const html = page(`${dir}${p}`);
    if (html) add(`${dir}${p}`, checkJsonLd(html, ['Service']));
  }
  const pricing = page(`${dir}pricing`);
  if (pricing) add(`${dir}pricing`, checkPricing(pricing));
  for (const [p, key] of Object.entries(BRIEF_PRODUCTS)) {
    const html = page(`${dir}${p}`);
    if (!html) continue;
    const briefOn = Boolean(linkSetting(env[key]));
    add(`${dir}${p}`, checkToggle(html, briefOn, /<div class="brief-form"[^>]*\bdata-brief\b/, `brief form (${key})`));
    if (briefOn) add(`${dir}${p}`, checkConsentBox(html));
  }
}

const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
if (!robots) failures.push('robots.txt: missing');
add('robots.txt', checkToggle(robots, Boolean(on.daum), /^#DaumWebMasterTool:/m, 'Daum verification line'));

if (failures.length) {
  console.error(`check-pages: ${failures.length} problem(s)`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
const filled = Object.entries(on).filter(([, v]) => v).map(([k]) => k);
console.log(`check-pages: JSON-LD, pricing, settings and consent hold (settings filled: ${filled.join(', ') || 'none'})`);
