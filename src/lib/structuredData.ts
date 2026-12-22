/**
 * Pure builders for the schema.org JSON-LD blocks in the page head: Organization and WebSite on every page, a Service on each product page.
 * Every value comes from the caller (the site constants and the existing copy objects), so no fact is invented here.
 * jsonLdText serialises a block so it is safe inside a script element: "<", ">" and "&" and the line separators are escaped.
 */

/** The schema.org vocabulary every block names as its context. */
export const SCHEMA_CONTEXT = 'https://schema.org';
/** The fragment that gives the organisation a stable id, so Service blocks can point at it. */
const ORG_FRAGMENT = '#organization';
/** The fragment that gives the website a stable id. */
const SITE_FRAGMENT = '#website';

export type JsonLd = Record<string, unknown>;

export interface OrgFacts {
  site: string;      // the origin, e.g. https://opsightintel.com
  name: string;      // the organisation's name
  logoPath: string;  // root-relative path of the logo image
  email: string;     // the public contact address
}

export interface ServiceFacts {
  site: string;
  url: string;        // absolute URL of the product page
  name: string;       // the product's name as the page names it
  description: string; // the page's own meta description
  serviceType: string; // the line, e.g. "Fraud intelligence"
  inLanguage: string;  // BCP 47 tag of the page
}

/** The Organization block. */
export function organization(f: OrgFacts): JsonLd {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Organization',
    '@id': `${f.site}/${ORG_FRAGMENT}`,
    name: f.name,
    url: `${f.site}/`,
    logo: `${f.site}${f.logoPath}`,
    email: f.email,
  };
}

/** The WebSite block, in the page's language. */
export function website(site: string, name: string, inLanguage: string): JsonLd {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'WebSite',
    '@id': `${site}/${SITE_FRAGMENT}`,
    name,
    url: `${site}/`,
    inLanguage,
    publisher: { '@id': `${site}/${ORG_FRAGMENT}` },
  };
}

/** The Service block for one product page. */
export function service(f: ServiceFacts): JsonLd {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Service',
    name: f.name,
    description: f.description,
    serviceType: f.serviceType,
    url: f.url,
    inLanguage: f.inLanguage,
    provider: { '@id': `${f.site}/${ORG_FRAGMENT}` },
  };
}

/** Characters that must not appear raw inside a script element, with their JSON escapes. */
const SCRIPT_ESCAPES: Record<string, string> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

/** JSON for a script type="application/ld+json" element; still valid JSON that parses back to the same block. */
export function jsonLdText(block: JsonLd): string {
  return JSON.stringify(block).replace(/[<>&\u2028\u2029]/g, (ch) => SCRIPT_ESCAPES[ch]);
}
