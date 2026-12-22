// Pure checks on built HTML for the rules a link check cannot see: valid JSON-LD
// with the expected blocks, a pricing page without numbers or OpSentry, and each
// operator setting rendering its feature exactly when it is filled. Every check
// takes strings and returns a list of failure messages; scripts/check-pages.mjs reads dist/.

/** Words that must never reach a built page: the engine's old internal name. */
export const FORBIDDEN_WORDS = [/drydock/i];
/** The product named on its own page and kept off the pricing page. */
const OPSENTRY = /opsentry/i;
const LD_SCRIPT = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;

/** Every JSON-LD block of a page, parsed; a block that does not parse is reported. */
export function jsonLdBlocks(html) {
  const blocks = [];
  const errors = [];
  for (const m of html.matchAll(LD_SCRIPT)) {
    try {
      blocks.push(JSON.parse(m[1]));
    } catch (err) {
      errors.push(`JSON-LD does not parse: ${err.message}`);
    }
  }
  return { blocks, errors };
}

/** The types of the blocks, e.g. ["Organization", "WebSite"]. */
export function ldTypes(blocks) {
  return blocks.map((b) => b['@type']);
}

/** Failures for a page's JSON-LD: it parses, and it has every type in `required`. */
export function checkJsonLd(html, required) {
  const { blocks, errors } = jsonLdBlocks(html);
  const types = ldTypes(blocks);
  return [...errors, ...required.filter((t) => !types.includes(t)).map((t) => `no ${t} JSON-LD block`)];
}

function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

/** The visible text of a page's <main>: scripts, styles and tags removed, entities decoded. */
export function mainText(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/);
  if (!m) return '';
  const bare = m[1]
    .replace(/<script\b[\s\S]*?<\/script>/g, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decodeEntities(bare).replace(/\s+/g, ' ').trim();
}

/** Failures for the pricing page: no digit and no OpSentry anywhere in its main content. */
export function checkPricing(html) {
  const text = mainText(html);
  const failures = [];
  const digit = text.match(/.{0,30}\d.{0,30}/);
  if (digit) failures.push(`pricing shows a number: "${digit[0]}"`);
  if (OPSENTRY.test(text)) failures.push('pricing names OpSentry');
  if (!text) failures.push('pricing has no main content');
  return failures;
}

/** Failures when a feature's marker is present while its setting is off, or missing while it is on. */
export function checkToggle(html, on, marker, label) {
  const present = marker.test(html);
  if (on && !present) return [`${label} is set but not rendered`];
  if (!on && present) return [`${label} is rendered but its setting is empty`];
  return [];
}

/** Failures for the brief form's consent box: present, unticked and required. */
export function checkConsentBox(html) {
  const box = html.match(/<input\b[^>]*\bname="consent"[^>]*>/);
  if (!box) return ['brief form has no consent checkbox'];
  const failures = [];
  if (!/\btype="checkbox"/.test(box[0])) failures.push('consent input is not a checkbox');
  if (/\bchecked\b/.test(box[0])) failures.push('consent checkbox is ticked by default');
  if (!/\brequired\b/.test(box[0])) failures.push('consent checkbox is not required');
  return failures;
}

/** Failures for words that must never appear in built output. */
export function checkForbidden(html) {
  return FORBIDDEN_WORDS.filter((w) => w.test(html)).map((w) => `contains a forbidden word (${w.source})`);
}
