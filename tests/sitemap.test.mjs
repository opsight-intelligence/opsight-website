// Tests for scripts/lib/sitemap-entries.mjs: page and public URLs, hreflang pairing and the XML.
// A page in both locales lists both plus x-default; a single-locale page lists none.
// noindex HTML files are recognised so the sitemap can leave them out.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isIndexed, pageUrl, priority, publicUrl, sitemapXml, splitLocale, withAlternates } from '../scripts/lib/sitemap-entries.mjs';

const SITE = 'https://example.org';

test('pageUrl maps page files to URLs', () => {
  assert.equal(pageUrl(SITE, 'index.astro'), `${SITE}/`);
  assert.equal(pageUrl(SITE, 'ko/index.astro'), `${SITE}/ko/`);
  assert.equal(pageUrl(SITE, 'ko/procurement/numbers.astro'), `${SITE}/ko/procurement/numbers`);
});

test('publicUrl maps public HTML files to URLs', () => {
  assert.equal(publicUrl(SITE, 'index.html'), `${SITE}/`);
  assert.equal(publicUrl(SITE, 'tr/fraud/index.html'), `${SITE}/tr/fraud/`);
  assert.equal(publicUrl(SITE, 'report.html'), `${SITE}/report.html`);
});

test('isIndexed spots a noindex robots tag', () => {
  assert.equal(isIndexed('<meta name="robots" content="noindex, follow">'), false);
  assert.equal(isIndexed('<meta name="description" content="x">'), true);
});

test('splitLocale separates the Korean prefix', () => {
  assert.deepEqual(splitLocale(SITE, `${SITE}/ko/`), { locale: 'ko', path: '/' });
  assert.deepEqual(splitLocale(SITE, `${SITE}/ko/fraud`), { locale: 'ko', path: '/fraud' });
  assert.deepEqual(splitLocale(SITE, `${SITE}/`), { locale: 'en', path: '/' });
  assert.deepEqual(splitLocale(SITE, `${SITE}/kosmos`), { locale: 'en', path: '/kosmos' });
});

test('withAlternates pairs locale mirrors and adds x-default', () => {
  const out = withAlternates(SITE, [
    { url: `${SITE}/fraud`, lastmod: 'd' },
    { url: `${SITE}/ko/fraud`, lastmod: 'd' },
    { url: `${SITE}/only-en`, lastmod: 'd' },
  ]);
  const expected = [
    { hreflang: 'en', href: `${SITE}/fraud` },
    { hreflang: 'ko', href: `${SITE}/ko/fraud` },
    { hreflang: 'x-default', href: `${SITE}/fraud` },
  ];
  assert.deepEqual(out[0].alternates, expected);
  assert.deepEqual(out[1].alternates, expected);
  assert.deepEqual(out[2].alternates, []);
});

test('sitemapXml declares the xhtml namespace and writes the links', () => {
  const xml = sitemapXml(SITE, withAlternates(SITE, [{ url: `${SITE}/`, lastmod: 'd' }, { url: `${SITE}/ko/`, lastmod: 'd' }]));
  assert.match(xml, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  assert.match(xml, /<xhtml:link rel="alternate" hreflang="ko" href="https:\/\/example\.org\/ko\/"\/>/);
  assert.equal(priority(SITE, `${SITE}/ko/`), '1.0');
  assert.equal(priority(SITE, `${SITE}/ko/fraud`), '0.9');
  for (const line of ['vessels', 'defence', 'pf']) {
    assert.equal(priority(SITE, `${SITE}/${line}`), '0.9');
    assert.equal(priority(SITE, `${SITE}/ko/${line}`), '0.9');
  }
  assert.equal(priority(SITE, `${SITE}/pricing`), '0.7');
});
