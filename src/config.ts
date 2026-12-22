// Site-wide configuration that is public by nature (it ships in the HTML).
//
// FORMSPREE_ID: the form id from formspree.io (the part after /f/). While it
// is empty, the contact panel composes a mail via the visitor's mail app
// instead of posting; set it and every form on the site starts delivering to
// the inbox the form was created with. A Formspree id is not a secret -- it is
// designed to be embedded in public pages -- so it lives here, not in an env.
//
// Operator settings (2026-12-22): read from the build environment
// (import.meta.env, so a GitHub Actions variable or a local .env file), each
// with an explicit empty default. Empty means the feature is off and the site
// renders nothing for it; no value is ever invented here. README lists them.
import { codeSetting, linkSetting, SETTING_OFF } from './lib/settings';

export const FORMSPREE_ID = 'mrpbzbrg';
export const FORMSPREE_ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : '';

/** Naver Search Advisor ownership code: the content of its naver-site-verification meta tag. Default empty (no tag). */
export const NAVER_SITE_VERIFICATION = codeSetting(import.meta.env.PUBLIC_NAVER_SITE_VERIFICATION ?? SETTING_OFF);
/** Daum webmaster code for robots.txt (src/pages/robots.txt.ts reads the raw value). Default empty (no line). */
export const DAUM_SITE_VERIFICATION_RAW: string = import.meta.env.PUBLIC_DAUM_SITE_VERIFICATION ?? SETTING_OFF;
/** Cloudflare Web Analytics site token (cookie-free beacon). Default empty (no script on any page). */
export const CF_ANALYTICS_TOKEN = codeSetting(import.meta.env.PUBLIC_CF_ANALYTICS_TOKEN ?? SETTING_OFF);
/** The 15-minute booking page (an https link). Default empty (no booking button). */
export const BOOKING_URL = linkSetting(import.meta.env.PUBLIC_BOOKING_URL ?? SETTING_OFF);

/** Products that offer the gated monthly brief. */
export type BriefProduct = 'fraud' | 'procurement';
/** The brief file per product (an https link or a root-relative path). Default empty (that product's form is hidden). */
export const BRIEF_URLS: Record<BriefProduct, string> = {
  fraud: linkSetting(import.meta.env.PUBLIC_BRIEF_FRAUD_URL ?? SETTING_OFF),
  procurement: linkSetting(import.meta.env.PUBLIC_BRIEF_PROCUREMENT_URL ?? SETTING_OFF),
};

/**
 * How long a contact or brief request is kept after the last contact, in years.
 * The privacy page and the consent text both state it; change it here and bump
 * CONSENT_TEXT_VERSION, because the consent a visitor gave names the period.
 */
export const CONTACT_RETENTION_YEARS = 3;
/** Version of the consent text the brief form shows; sent with every consent. Bump on any change to that text. */
export const CONSENT_TEXT_VERSION = '2026-12-22';
