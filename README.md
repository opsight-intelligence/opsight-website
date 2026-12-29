# opsight-website

The public marketing website for OpSight Intelligence: an Astro site built by
GitHub Actions and served from GitHub Pages behind Cloudflare. The layout is
described below; `CONTRIBUTING.md` holds the branch, version and changelog
rules, and `docs/security-headers.md` the response headers the site expects.

## Develop and build

```sh
npm ci            # once; Node 22+
npm run dev       # http://localhost:4321, live reload
npm test          # unit tests for the pure modules (node --test, no dependencies)
npm run build     # tests + sitemap + figures + build + check-dist (links, titles,
                  # canonicals) + check-pages (JSON-LD, pricing, settings, consent,
                  # forbidden words and the new line pages' topic boundaries)
npm run preview   # serve dist/ exactly as Pages will
```

Live numbers (`stats.json` and the `procurement-*.json` / `agent-demo.json`
files at the repo root) are rewritten nightly by other repos. Before every
build and dev server, `scripts/figures.mjs` copies them into `public/data/`
(ignored by git), and the pages fetch them from `/data/<file>` on the site's
own origin, so a visitor's browser never calls a third-party host for them.
The nightly push to `main` triggers a Pages build, which keeps them fresh. A
missing file is a warning, not a failed build: its section shows its fallback.

## Settings

Operator settings are read at build time from `import.meta.env` (`src/config.ts`). In
production they are GitHub **repository variables** (Settings, Secrets and variables,
Actions, Variables) that `.github/workflows/pages.yml` passes to the build; locally, a
`.env` copied from `.env.example`. Every one defaults to empty, and **empty means the
feature is off**: nothing is rendered for it. None is a secret; all of them ship in HTML.

| Setting | When filled |
|---------|-------------|
| `PUBLIC_NAVER_SITE_VERIFICATION` | `<meta name="naver-site-verification">` on every page |
| `PUBLIC_DAUM_SITE_VERIFICATION` | Daum's `#DaumWebMasterTool:` line in the generated `robots.txt` (the code alone or the whole line) |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics beacon on every page (cookie-free); add its origins to the CSP first (`docs/security-headers.md`) |
| `PUBLIC_BOOKING_URL` | A "book 15 minutes" button beside every contact form (https links only) |
| `PUBLIC_BRIEF_FRAUD_URL`, `PUBLIC_BRIEF_PROCUREMENT_URL` | The gated monthly brief form on that product page; the link to the file appears only after a successful, consented submit. The file must be aggregate and dated: no firm, agency or person named |

Values that are not an https link (or a `/path` for the brief) or not a single word (for
the codes and the token) are treated as empty. `scripts/check-pages.mjs` fails the build if
a feature is rendered with its setting empty, or missing with it filled. A changed setting
reaches the live site only with the next Pages build, which runs from `main`.

The contact and brief retention period (`CONTACT_RETENTION_YEARS`) and the consent text
version (`CONSENT_TEXT_VERSION`) are constants in `src/config.ts`; the privacy page and the
consent text read them. Bump the version whenever the consent text changes.

### Registering the site with Naver and Daum

Search engine registration is operator work; the site only carries the proof of ownership.

1. **Naver Search Advisor** (searchadvisor.naver.com): Webmaster tools, add the site
   `https://opsightintel.com`, and pick the HTML tag method. Copy the tag's `content`
   value into the repository variable `PUBLIC_NAVER_SITE_VERIFICATION`, let the site
   rebuild, then confirm ownership in Search Advisor. Under Requests, submit the
   sitemap `https://opsightintel.com/sitemap.xml`.
2. **Daum Webmaster Tool** (webmaster.daum.net): register `https://opsightintel.com`.
   Daum shows a robots.txt line starting `#DaumWebMasterTool:`. Put that line (or the
   code after the prefix) into `PUBLIC_DAUM_SITE_VERIFICATION`, let the site rebuild,
   check `https://opsightintel.com/robots.txt` shows the line, then confirm in Daum.

The sitemap lists every page with its hreflang alternates (English and Korean), plus any
HTML file in `public/` that is not marked noindex.

## Layout

| Path | What it holds |
|------|---------------|
| `src/pages/` | One `.astro` file per route; `src/pages/ko/` mirrors it in Korean |
| `src/i18n/` | Page copy, one object per locale; `lineTypes.ts` and `cardSection.ts` hold the shapes shared by the newer pages and sections |
| `src/components/`, `src/layouts/Base.astro` | Shared page sections, nav and head; `src/components/site/` holds the 2026-12 redesign sections (photo hero, lifecycle scroll, photo tiles and band, network explorer, proof panels), the shared body of the vessel, defence and PF pages (`LineBody.astro`) and the card sections the older pages gained on 2026-12-28 (`CardSection.astro`) |
| `src/lib/` | Pure logic with no DOM access: the signal field, the lifecycle dot positions, the synthetic fraud network, the settings normalisation and the JSON-LD builders |
| `src/config.ts` | Public site configuration: the Formspree form id, the operator settings, the retention period and the consent text version |
| `scripts/` | Build helpers: sitemap, figures copy, Open Graph cards, favicon, dist check, page check; their pure logic in `scripts/lib/` |
| `tests/` | `node --test` unit tests for `src/lib/` and `scripts/lib/` |
| `public/` | Static files copied as-is (fonts, images, legacy redirects) |
| `public/design/` | The design CSS: tokens and components, the editorial look, and the redesign's shell (`site-shell.css`) and sections (`site-sections.css`) |
| `visuals/` | Prompt manifest, render script, retouch step (`retouch.py`, paints over invented lettering at the regions a still lists under `retouch`; run it before `to-webp.sh`) and WebP conversion (`to-webp.sh`) for the illustrated and photo-style stills |
| `docs/` | Operational notes, such as the security headers |

## Branches

`main` is production and `develop` is the integration branch; neither takes
direct commits. Every change goes through a `feature/` or `bugfix/` branch and
a pull request into `develop`, and reaches `main` only through a release. See
`CONTRIBUTING.md`.
