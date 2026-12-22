# Security headers

This file records the HTTP response headers opsightintel.com is expected to send.
GitHub Pages cannot set custom headers, so they are configured in Cloudflare (a
Transform Rule on the zone), not in this repository. Any change to what the site loads
must be reflected here first and then copied into Cloudflare by hand.

## Content-Security-Policy

What the built site loads, checked against `dist/` after `npm run build`:

| Directive | Source | Why |
|-----------|--------|-----|
| `script-src` | `'self' 'unsafe-inline' https://cdn.plot.ly` | Astro inlines small page scripts; the legacy demo dashboards in `public/demodashboard/` load Plotly (with SRI) |
| `style-src` | `'self' 'unsafe-inline'` | Astro inlines scoped styles |
| `img-src` | `'self' data: blob:` | Local images, inline SVG data URIs, chart exports |
| `font-src` | `'self' data:` | Self-hosted fonts in `public/fonts/` |
| `connect-src` | `'self' https://formspree.io` | Live figures are fetched from `/data/` on the same origin; the contact panel and the should-price calculator `fetch()` a POST to `https://formspree.io/f/<id>` (`src/config.ts`) |
| `form-action` | `'self' https://formspree.io` | No form has an `action` today (all submit through `fetch`), but a no-script fallback to Formspree must not be blocked |

### Origins the operator settings add

The settings in `src/config.ts` (README, "Settings") are empty by default, and an empty
setting loads nothing. Two of them change what the browser loads once filled:

| Setting | Directive | Source to add | Why |
|---------|-----------|---------------|-----|
| `PUBLIC_CF_ANALYTICS_TOKEN` | `script-src` | `https://static.cloudflareinsights.com` | The Web Analytics beacon script |
| `PUBLIC_CF_ANALYTICS_TOKEN` | `connect-src` | `https://cloudflareinsights.com` | Where the beacon posts its page-view counts |
| `PUBLIC_BOOKING_URL` | none | none | A plain link opened in a new tab; navigation is not governed by CSP. Embedding the booking page in a frame instead would need its origin in `frame-src` |
| `PUBLIC_BRIEF_<PRODUCT>_URL` | none | none | The download is a plain link shown after the form posts to Formspree, which `connect-src` already allows |
| `PUBLIC_NAVER_SITE_VERIFICATION`, `PUBLIC_DAUM_SITE_VERIFICATION` | none | none | A meta tag and a robots.txt line; nothing is loaded |

With analytics on, the policy becomes:

```
default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.plot.ly https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://formspree.io https://cloudflareinsights.com; object-src 'none'; base-uri 'self'; form-action 'self' https://formspree.io; frame-ancestors 'self'
```

Update the Cloudflare rule before setting the token, or the beacon is reported (Report-Only)
or blocked (enforcing).

The policy, as one header value:

```
default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.plot.ly; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://formspree.io; object-src 'none'; base-uri 'self'; form-action 'self' https://formspree.io; frame-ancestors 'self'
```

## Current state and rollout

As of 2026-12-14 Cloudflare sends the policy as `Content-Security-Policy-Report-Only`,
with `connect-src 'self'` and `form-action 'self'`. Enforced as-is, that would block
every Formspree submission. Before switching the header to the enforcing
`Content-Security-Policy`:

1. Replace the Report-Only value in Cloudflare with the policy above.
2. Submit the contact panel and the calculator's ask form on the live site and confirm
   the browser console shows no CSP report for `formspree.io`.
3. Only then rename the header to `Content-Security-Policy`.

## Other headers

Cloudflare also sends `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`,
`Referrer-Policy: strict-origin-when-cross-origin` and a `Permissions-Policy` that
disables camera, microphone, geolocation, payment, USB and interest cohorts. Keep
those as they are.
