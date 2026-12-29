// Tests for scripts/lib/page-checks.mjs: the post-build rules on built HTML.
// Each check must pass on a compliant page and name the problem on a broken one.
// The HTML here is hand-written fixtures, not a build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkConsentBox, checkForbidden, checkJsonLd, checkPricing, checkToggle, mainText } from '../scripts/lib/page-checks.mjs';

const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

test('checkJsonLd needs parseable blocks of every required type', () => {
  const html = ld({ '@type': 'Organization' }) + ld({ '@type': 'WebSite' });
  assert.deepEqual(checkJsonLd(html, ['Organization', 'WebSite']), []);
  assert.deepEqual(checkJsonLd(html, ['Service']), ['no Service JSON-LD block']);
  assert.match(checkJsonLd('<script type="application/ld+json">{bad</script>', [])[0], /does not parse/);
});

test('mainText keeps only the visible main content', () => {
  const html = '<nav>OpSentry</nav><main><h1>Hi</h1><script>var x = 1;</script><p>it&#39;s</p></main><footer>2026</footer>';
  assert.equal(mainText(html), "Hi it's");
});

test('checkPricing refuses digits and OpSentry in main, ignores nav and footer', () => {
  const ok = '<nav>OpSentry</nav><main><p>Quoted on request.</p></main><footer>© 2026</footer>';
  assert.deepEqual(checkPricing(ok), []);
  assert.match(checkPricing('<main><p>From 1,000,000 won</p></main>')[0], /number/);
  assert.deepEqual(checkPricing('<main><p>OpSentry plans</p></main>'), ['pricing names OpSentry']);
  assert.match(checkPricing('<main><p>&#50;</p></main>')[0], /number/);
});

test('checkToggle reports both directions', () => {
  assert.deepEqual(checkToggle('<a data-booking>', true, /data-booking/, 'booking'), []);
  assert.deepEqual(checkToggle('', false, /data-booking/, 'booking'), []);
  assert.deepEqual(checkToggle('', true, /data-booking/, 'booking'), ['booking is set but not rendered']);
  assert.deepEqual(checkToggle('<a data-booking>', false, /data-booking/, 'booking'), ['booking is rendered but its setting is empty']);
});

test('checkConsentBox wants an unticked, required checkbox', () => {
  assert.deepEqual(checkConsentBox('<input id="c" name="consent" type="checkbox" value="yes" required>'), []);
  assert.deepEqual(checkConsentBox('<input name="consent" type="checkbox" required checked>'), ['consent checkbox is ticked by default']);
  assert.deepEqual(checkConsentBox('<input name="consent" type="checkbox">'), ['consent checkbox is not required']);
  assert.deepEqual(checkConsentBox('<p>none</p>'), ['brief form has no consent checkbox']);
});

test('checkForbidden catches the old engine name in any case', () => {
  assert.equal(checkForbidden('<p>DryDock</p>').length, 1);
  assert.deepEqual(checkForbidden('<p>procurement</p>'), []);
});


