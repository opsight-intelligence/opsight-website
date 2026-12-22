// Tests for src/lib/structuredData.ts: the JSON-LD blocks and their safe serialisation.
// Each block must carry the schema.org context and the values it was given, and nothing else invented.
// jsonLdText must stay valid JSON while never containing a raw "<", so copy cannot close the script element.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jsonLdText, organization, SCHEMA_CONTEXT, service, website } from '../src/lib/structuredData.ts';

const SITE = 'https://example.org';

test('organization carries the given facts and a stable id', () => {
  const org = organization({ site: SITE, name: 'Example', logoPath: '/logo.svg', email: 'hi@example.org' });
  assert.deepEqual(org, {
    '@context': SCHEMA_CONTEXT, '@type': 'Organization', '@id': `${SITE}/#organization`,
    name: 'Example', url: `${SITE}/`, logo: `${SITE}/logo.svg`, email: 'hi@example.org',
  });
});

test('website and service point at the organization', () => {
  const site = website(SITE, 'Example', 'ko');
  assert.equal(site['@type'], 'WebSite');
  assert.equal(site.inLanguage, 'ko');
  assert.deepEqual(site.publisher, { '@id': `${SITE}/#organization` });
  const svc = service({ site: SITE, url: `${SITE}/fraud`, name: 'Fraud', description: 'D', serviceType: 'Fraud', inLanguage: 'en' });
  assert.equal(svc['@type'], 'Service');
  assert.deepEqual(svc.provider, { '@id': `${SITE}/#organization` });
  assert.equal(Object.hasOwn(svc, 'offers'), false);
});

test('jsonLdText escapes script-breaking characters and round-trips', () => {
  const block = { name: '</script><b>&amp;\u2028' };
  const text = jsonLdText(block);
  assert.doesNotMatch(text, /[<>&\u2028]/);
  assert.deepEqual(JSON.parse(text), block);
});
