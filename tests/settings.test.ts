// Tests for src/lib/settings.ts: how each operator setting is normalised.
// An unset, empty or unsafe value must turn its feature off; a valid one passes through trimmed.
// Run with `npm test` (node --test, no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanSetting, codeSetting, daumRobotsLine, linkSetting, robotsTxt, SETTING_OFF } from '../src/lib/settings.ts';

const SITE = 'https://example.org';

test('cleanSetting trims strings and treats anything else as unset', () => {
  assert.equal(cleanSetting('  abc  '), 'abc');
  assert.equal(cleanSetting(undefined), SETTING_OFF);
  assert.equal(cleanSetting(42), SETTING_OFF);
});

test('linkSetting keeps https and root-relative links only', () => {
  assert.equal(linkSetting(' https://cal.example/opsight '), 'https://cal.example/opsight');
  assert.equal(linkSetting('/briefs/procurement.pdf'), '/briefs/procurement.pdf');
  for (const bad of ['', 'http://cal.example', 'javascript:alert(1)', '//evil.example/x', 'https://', 'cal.example']) {
    assert.equal(linkSetting(bad), SETTING_OFF, bad);
  }
});

test('codeSetting accepts one word and refuses markup or spaces', () => {
  assert.equal(codeSetting('a1b2c3d4'), 'a1b2c3d4');
  assert.equal(codeSetting('ab"><script>'), SETTING_OFF);
  assert.equal(codeSetting('two words'), SETTING_OFF);
  assert.equal(codeSetting(''), SETTING_OFF);
});

test('daumRobotsLine accepts the code alone or the whole line', () => {
  assert.equal(daumRobotsLine('abc:def'), '#DaumWebMasterTool:abc:def');
  assert.equal(daumRobotsLine('#DaumWebMasterTool:abc:def'), '#DaumWebMasterTool:abc:def');
  assert.equal(daumRobotsLine(''), SETTING_OFF);
  assert.equal(daumRobotsLine('#DaumWebMasterTool:'), SETTING_OFF);
  assert.equal(daumRobotsLine('abc\nDisallow: /'), SETTING_OFF);
});

test('robotsTxt names the sitemap and adds the Daum line only when given', () => {
  const plain = robotsTxt(SITE, '');
  assert.match(plain, /^User-agent: \*\nAllow: \/\n\nSitemap: https:\/\/example\.org\/sitemap\.xml\n$/);
  assert.doesNotMatch(plain, /Daum/);
  assert.match(robotsTxt(SITE, '#DaumWebMasterTool:x'), /\n#DaumWebMasterTool:x\n$/);
});
