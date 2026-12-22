// Types of the operator settings the build reads from import.meta.env.
// Each is optional: an unset or empty value turns its feature off (src/config.ts).
// The list mirrors the settings table in README.md.

interface ImportMetaEnv {
  readonly PUBLIC_NAVER_SITE_VERIFICATION?: string;
  readonly PUBLIC_DAUM_SITE_VERIFICATION?: string;
  readonly PUBLIC_CF_ANALYTICS_TOKEN?: string;
  readonly PUBLIC_BOOKING_URL?: string;
  readonly PUBLIC_BRIEF_FRAUD_URL?: string;
  readonly PUBLIC_BRIEF_PROCUREMENT_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
