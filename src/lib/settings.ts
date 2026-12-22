/**
 * Pure normalisation of the operator settings the site reads at build time (verification codes, the analytics token, the booking and brief links).
 * Every setting arrives as an optional string and leaves as a trimmed string, where the empty string means the feature is off and nothing is rendered.
 * Nothing here reads the environment; src/config.ts passes import.meta.env values in and src/pages/robots.txt.ts builds robots.txt from the result.
 */

/** The value a setting has when the operator has not filled it: the feature is off. */
export const SETTING_OFF = '';

/** Daum's site-ownership line in robots.txt starts with this prefix; the operator's code follows it. */
export const DAUM_ROBOTS_PREFIX = '#DaumWebMasterTool:';

/** The only absolute scheme a link setting may use; anything else (http:, javascript:, data:) is refused. */
const SECURE_SCHEME = 'https://';
/** A root-relative path on this site, such as a brief file served from public/. */
const ROOT_PATH = '/';
/** A protocol-relative URL ("//host/x") is not a root-relative path. */
const PROTOCOL_RELATIVE = '//';
/** A token or verification code is one word: letters, digits and the separators the services use. */
const CODE_PATTERN = /^[A-Za-z0-9_.:-]+$/;

/** Trim a raw setting; anything that is not a string counts as unset. */
export function cleanSetting(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim() : SETTING_OFF;
}

/** A link setting: an https URL or a root-relative path, otherwise off. */
export function linkSetting(raw: unknown): string {
  const value = cleanSetting(raw);
  if (value.startsWith(SECURE_SCHEME) && value.length > SECURE_SCHEME.length) return value;
  if (value.startsWith(ROOT_PATH) && !value.startsWith(PROTOCOL_RELATIVE)) return value;
  return SETTING_OFF;
}

/** A code setting (verification code, analytics token): one word with no spaces or markup, otherwise off. */
export function codeSetting(raw: unknown): string {
  const value = cleanSetting(raw);
  return CODE_PATTERN.test(value) ? value : SETTING_OFF;
}

/** The Daum robots.txt line for a code, accepting the code alone or the whole line as Daum shows it. */
export function daumRobotsLine(raw: unknown): string {
  const value = cleanSetting(raw);
  const code = value.startsWith(DAUM_ROBOTS_PREFIX) ? value.slice(DAUM_ROBOTS_PREFIX.length) : value;
  const clean = codeSetting(code);
  return clean ? `${DAUM_ROBOTS_PREFIX}${clean}` : SETTING_OFF;
}

/** robots.txt for the site: allow everything, name the sitemap, and add Daum's line when it is set. */
export function robotsTxt(site: string, daumLine: string): string {
  const lines = ['User-agent: *', 'Allow: /', '', `Sitemap: ${site}/sitemap.xml`];
  if (daumLine) lines.push('', daumLine);
  return `${lines.join('\n')}\n`;
}
