/**
 * Facts about the site itself that more than one module needs: its origin, its name and the logo path.
 * They were constants inside Base.astro; the JSON-LD blocks need the same values, so they live here once.
 * Pure constants, no I/O.
 */

/** The public origin of the site, without a trailing slash. */
export const SITE = 'https://opsightintel.com';
/** The organisation's name as the site and its structured data state it. */
export const SITE_NAME = 'Opsight Intelligence';
/** Root-relative path of the logo used in the Organization block. */
export const LOGO_PATH = '/favicon.svg';
