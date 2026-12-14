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
