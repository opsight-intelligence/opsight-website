# opsight-website

The public marketing website for OpSight Intelligence: an Astro site built by
GitHub Actions and served from GitHub Pages behind Cloudflare. The layout is
described below; `CONTRIBUTING.md` holds the branch, version and changelog
rules, and `docs/security-headers.md` the response headers the site expects.

## Develop and build

```sh
npm ci            # once; Node 22+
npm run dev       # http://localhost:4321, live reload
npm run build     # sitemap + figures + build + check-dist (links, titles, canonicals)
npm run preview   # serve dist/ exactly as Pages will
```

Live numbers (`stats.json` and the `procurement-*.json` / `agent-demo.json`
files at the repo root) are rewritten nightly by other repos. Before every
build and dev server, `scripts/figures.mjs` copies them into `public/data/`
(ignored by git), and the pages fetch them from `/data/<file>` on the site's
own origin, so a visitor's browser never calls a third-party host for them.
The nightly push to `main` triggers a Pages build, which keeps them fresh. A
missing file is a warning, not a failed build: its section shows its fallback.

## Layout

| Path | What it holds |
|------|---------------|
| `src/pages/` | One `.astro` file per route; `src/pages/ko/` mirrors it in Korean |
| `src/i18n/` | Page copy, one object per locale |
| `src/components/`, `src/layouts/Base.astro` | Shared page sections, nav and head; `src/components/site/` holds the 2026-12 redesign sections (photo hero, lifecycle scroll, photo tiles and band, network explorer, proof panels) |
| `src/lib/` | Pure layout logic with no DOM access: the signal field, the lifecycle dot positions, the synthetic fraud network |
| `src/config.ts` | Public site configuration (the Formspree form id) |
| `scripts/` | Build helpers: sitemap, figures copy, Open Graph cards, favicon, dist check |
| `public/` | Static files copied as-is (fonts, images, legacy redirects) |
| `public/design/` | The design CSS: tokens and components, the editorial look, and the redesign's shell (`site-shell.css`) and sections (`site-sections.css`) |
| `visuals/` | Prompt manifest, render script and WebP conversion (`to-webp.sh`) for the illustrated and photo-style stills |
| `docs/` | Operational notes, such as the security headers |

## Branches

`main` is production and `develop` is the integration branch; neither takes
direct commits. Every change goes through a `feature/` or `bugfix/` branch and
a pull request into `develop`, and reaches `main` only through a release. See
`CONTRIBUTING.md`.
