# Changelog

All notable changes to this site are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Routine figure refreshes take no version bump and are not listed (from 0.38.4).

## [Unreleased]

### Changed

- CI skips release-branch PRs and back-merges into develop, whose code develop
  already tested; the push to main still runs, as do feature and hotfix PRs.

## [0.43.0] - 2026-12-29

### Changed
- Opsight Noa is now presented as the one Opsight product: every module in one console. The home
  hero says so, names what clients open in it (Trace, Signal and Atlas for fraud teams; OEE,
  throughput and cycle-time analysis for plants) and says Noa is set up per client, from one module
  to every domain. Its main action opens the Noa page. The home lines section is now "Inside Opsight Noa".
- The nav starts with a highlighted Opsight Noa link. The Products menu is renamed Inside Noa, and
  the Platform menu holds the overview, pricing, security and method.
- The Noa page reads as the product page. "What is inside Noa" lists every domain by its modules,
  adds vessels and PF distress, and says a client can take a single module. Each line page eyebrow now starts "Opsight Noa ·", except OpSentry, the free standalone
  tool. The pricing lead says what is bought is Noa, scoped to the domains a client needs. Both
  languages.

## [0.42.1] - 2026-12-29

### Changed
- The fraud page, home tile, about and method copy no longer present the fraud line as Telegram-only: it
  names messaging apps, forums, open chats and marketplaces, and the sources section ("Every channel where
  fraud is advertised") lists messaging channels as one source among the others, with new sources added
  as they are approved. Both languages.

## [0.42.0] - 2026-12-29

### Added
- Nine new generated photographs, each its own cover: a container port and a ship at sea for `/vessels`,
  an unfinished tower with idle cranes and a construction site for `/pf`, a hangar and a naval pier for
  `/defence`, and new heroes for `/pricing`, `/security` and `/privacy`, so no two pages open on the same
  picture. The home tiles for vessels, defence and PF use the new covers. Prompts and seeds are in
  `visuals/manifest.json`; `visuals/retouch.py` paints over the invented lettering or emblems the model
  drew at the regions a still lists under `retouch`.
- The console has a product name, Opsight Noa (옵사이트 노아; Noa for short): nav, page title, eyebrow,
  headline and the platform page's link to it.
- Three new line pages in English and Korean, each with a Service JSON-LD block, an Open Graph card, a
  sitemap entry at product priority, a home tile and a place in the nav and footer: `/vessels` (vessel
  intelligence on public AIS and port-call data: dark periods, identity and flag swaps, ship-to-ship
  meetings, tracks touching sanctioned vessels, suspicious routes; Korea and Turkey), `/defence` (public
  defence tender notices at home and abroad matched to an exporter's product lines, with deadline,
  amendment and cancellation alerts; public notices only) and `/pf` (PF and construction-distress early
  warning: the contagion view from a contractor to its projects and the lenders exposed, ranked risk
  signals with public evidence, never a default verdict).
- New capabilities on existing pages, both languages: fraud (sources beyond Telegram, court-grade evidence
  custody, cross-domain investigations, disinformation-for-hire and astroturfing detection), procurement
  (foreign tenders with an OCDS export, contracts, change orders, negotiated contracts, pre-specifications,
  order plans, delivery requests, other portals and anonymous agency scorecards), platform (counterparty
  screening, the mule-account consortium, the newsroom licence), console (the client portal with partner
  white-label, OIDC SSO with SAML coming, passkeys and step-up, session control, IP allow-lists) and
  manufacturing (read-only edge agent and connectors, die casting and stamping, Korean UI, on-prem package).
- Pricing, security and privacy pages in English and Korean. Pricing lists what each tier of the fraud,
  procurement and manufacturing lines includes, quoted on request with no figures; OpSentry keeps its
  prices on its own page and is not listed. Security is a compliance mapping of what is in place and what
  is planned to the ISMS-P and CSAP control areas, claiming no certification. Privacy (개인정보 처리방침)
  states what the forms collect, purpose, retention, processors and overseas transfer, rights and contact.
  Pricing is in the top navigation; all three are in the footer; each has an Open Graph card.
- JSON-LD: Organization and WebSite on every page, a Service block on each product page, built from the
  existing copy.
- Operator settings with empty defaults (`.env.example`, README "Settings"): Naver verification tag, Daum
  robots.txt line, Cloudflare Web Analytics token, booking link and the monthly brief file per product.
  Empty leaves the feature off; the Pages build reads them from repository variables.
- A "book 15 minutes" button beside every contact form when the booking link is set.
- A gated monthly brief form on the fraud and procurement pages: email, product and an unticked, required
  consent box that states purpose, retention and the overseas processor, linking the privacy page; it sends
  `consent=yes`, the consent text version and the product to Formspree and shows the brief link only after
  a successful submit.
- `scripts/check-pages.mjs` in `postbuild`: valid JSON-LD, no number or OpSentry on the pricing page, each
  setting rendered exactly when filled, the consent box unticked and required, and no forbidden word.
- Unit tests (`npm test`, `node --test`, run before every build) for the settings, JSON-LD and sitemap logic
  and the page checks.

### Changed
- The top navigation is two menus and one link: Products (every line) and Platform (overview, Opsight
  Noa, pricing, security, method), then About. The menus open without script; with it, one is
  open at a time and a click outside or Escape closes them. On narrow screens they unfold inside the
  menu panel.
- The top nav lists every line, then platform, console and pricing; Method and About moved to the footer
  only (since replaced by the two menus above). The console's defence role moved from planned to built. The home page names all the lines.
- README layout table lists `src/lib/` and `public/design/`.
- The sitemap carries hreflang alternates for every English and Korean pair and includes indexed HTML files
  from `public/` (noindex stubs stay out).
- `robots.txt` is generated at build time (`src/pages/robots.txt.ts`) so it can carry the Daum line.
- `docs/security-headers.md` lists the CSP origins the analytics setting adds.

- Privacy page: Zoho Mail's country (United States) and the named privacy officer
  (개인정보 보호책임자), as decided by the operator; retention stays 3 years.

### Security

- `domutils` pinned to 4.1.2 through an npm override (CVE-2026-145164, CVE-2026-145165 in 3.2.2, reached via astro, svgo and css-select); svgo's style inlining checked with it.

## [0.41.0] - 2026-12-15

### Added
- Redesign, second pass: every remaining page opens on a photo hero under the overlay nav. Procurement
  (archive), OpSentry (server corridor), platform (night coastline), console, method and about (four new
  stills in `visuals/manifest.json`), with photo bands for procurement's problem, platform's and console's
  honesty lists, method's sources, about's location and OpSentry's closing actions.
- Method tells the lifecycle by scrolling, as the home page does.

### Changed
- Procurement keeps its live figures, collection and coverage on the page; the market charts, the
  should-price calculator and the integrity checks open in place from a row of buttons.
- OpSentry shows the illustrative terminal beside "why deterministic"; red-team results, production
  features, governance and what gets blocked open from a row of buttons.
- Numbered lists replace card grids where a row left one card stranded (OpSentry's problem, method's
  intelligence object).
- The procurement numbers page's drawing no longer runs past the right edge of the screen.

### Removed
- The fraud and manufacturing hero drawings and the old signal hero, no longer used by any page.

### Changed
- Manufacturing is shorter: a factory photo hero, the pulse numbers, the six principles as a plain numbered
  list and the industries stay on the page; the agent run, the insight examples and the demos open in place
  from a row of buttons (one at a time, keyboard and no-script friendly), and the hero and pulse links open
  the agent run directly.

## [0.40.0] - 2026-12-15

### Added
- Redesign, first pass: a sharper dark shell on every page (square-cut buttons and cards, larger display
  type, a navigation bar that sits transparent over photo heroes and turns solid on scroll, and a footer
  with product, company and language columns).
- Home: a full-screen photo hero under the signal field, the lifecycle told by scrolling (the dots move
  from scattered signals to a grid, light up as findings, gather into a ring and line up in a published
  document), the lines as photo tiles, and the live/synthetic promise on a photo band.
- Fraud: a photo hero, an explorable vishing network (select a node to read what the role does; labelled
  Synthetic, an illustration and not collected data) and delivery on a photo band.
- Eight photo-style stills in `visuals/manifest.json` (kind `photo`: invented scenes, silhouettes only, no
  text or brands) and `visuals/to-webp.sh`, which converts renders into the 1600 and 800 wide WebP files.

### Changed
- The contact form is one slim row on wide screens (work email, a one-line message, send) with underlined
  fields and no card; it stacks on phones. The message is now a single-line field, as its label asks.
- The entrance flag for scroll motion is set in the page head, so animated text no longer flashes before
  it fades in.

## [0.39.1] - 2026-12-14

### Added
- `docs/security-headers.md`: the Content-Security-Policy the site needs, checked
  against the build, with `https://formspree.io` in `connect-src` and `form-action`
  so the contact and calculator forms keep working once the policy is enforced.
- README layout table and a branches section.

### Changed
- CONTRIBUTING follows Git Flow throughout: `VERSION` moves only on release and
  hotfix branches, feature PRs add a changelog entry and README update, and
  commit subjects no longer carry a version.
- Comments, the Pages workflow header and past changelog entries no longer name
  internal repositories or the local hardware the visuals are rendered on.
- `astro` 7.4.12 to 7.4.13 (Dependabot #82).

### Removed
- README and CONTRIBUTING references to an internal notes file that is not part
  of the repository, and the description of the organisation's branch-protection
  set-up.
- Two stale, empty `## [Unreleased]` headings left inside older releases.

### Security
- `checks.yml`: `aquasecurity/trivy-action` pinned to a full commit SHA (v0.36.0)
  and a top-level `permissions: contents: read` block added.

## [0.39.0] - 2026-11-18

### Changed
- Live figures are served from the site's own origin. The build copies the
  root figure files (`stats.json`, `procurement-*.json`, `agent-demo.json`)
  into `/data/` (`scripts/figures.mjs`, run before every build and dev server),
  and every component fetches `/data/<file>` instead of the repository's raw
  GitHub URL, so a visitor's browser no longer calls GitHub to show a number.
  File names and locations at the repo root are unchanged. A missing file
  warns at build time and its section keeps its placeholder or
  "unavailable" message.
- The nightly figures push now triggers a Pages build (the figure files left
  the workflow's ignore list), which is what keeps the served copies fresh.
- Dependencies: `npm audit fix` moves Astro to 7.4.12, past the dynamic-tag
  attribute injection advisory. The lock file keeps every optional platform
  package (`@emnapi/*`, the linux and wasm32 bindings), so `npm ci` installs
  on the Linux Pages runner. One advisory remains with no patched release
  upstream (picomatch ReDoS, build-time only).

### Removed
- The pre-Astro home page `public/index-legacy.html` and the link checker's
  exception for it.

## [0.38.5] - 2026-11-17

### Added
- `LICENSE`: the repository is published for viewing only, all rights reserved. The
  self-hosted font in `public/fonts/` keeps its own licence beside it.
- `.github/CODEOWNERS` naming the maintainer as owner of every path.

## [0.38.4] - 2026-11-17

### Removed
- Two internal working-notes files are no longer published with the site's
  source: the repository guide for the development setup and an old Cloudflare
  visibility checklist. Both stay on the operator's machine and are ignored, as
  is `logs/`.

### Changed
- The nightly figures refresh no longer bumps VERSION (fixed in the deploy
  script upstream). From here VERSION moves only with a release, so
  it matches the newest tag again.

## [0.38.3] - 2026-11-17

### Fixed
- **The 0.38.2 deploy never went out.** Its lock file, rewritten by
  `npm audit fix` on macOS, was rejected by `npm ci` on the Linux Pages runner
  as out of sync (missing `@emnapi/*` entries), so the build stopped before the
  site was built. The lock file is back to the one the runner last installed.
  The dependency patch listed under 0.38.2 is therefore undone, and
  `npm audit` reports one moderate advisory in Astro again; redo the patch on
  Linux or in CI, where the lock file can be checked against the runner.

## [0.38.2] - 2026-11-17

### Added
- **Menu button on narrow screens.** Under 860px the nav links fold behind a
  button (`aria-expanded`, `aria-controls`), so a phone no longer opens on three
  rows of links. Without the inline script the button stays hidden and the links
  wrap as before.
- **`/.well-known/security.txt`** with the contact address, languages and an
  expiry date (2027-11-01; renew it before then). The Pages upload step now sets
  `include-hidden-files`, because the action drops dot-folders otherwise.
- **`/favicon.ico`** (16, 32 and 48 px) for clients that never read the SVG
  link, written from `public/favicon.svg` by `scripts/favicon.mjs`.
- **Integrity hash on the Plotly script** in the six demo dashboards
  (`integrity` + `crossorigin`), so a changed CDN file is refused by the browser.

### Changed
- **Korean text breaks between words.** `:lang(ko)` sets `word-break: keep-all`
  with `overflow-wrap: break-word`, so a headline no longer splits a word across
  two lines on a narrow screen.
- **The home line cards fill their last row.** Three across on a six-track
  grid above 960px, so the last two of five cards share the full width instead
  of leaving an empty slot.
- **Live tiles show the date only.** The file name after the date
  (`source stats.json`) was a pipeline detail on a customer page and is gone;
  the date and the Live badge stay.
- **The home figures lead with procurement.** Notices and awards come first,
  then the fraud counts, so the row opens on its largest numbers.
- **Dependencies patched** with `npm audit fix` (Astro and its tree, lock file
  only); the audit reports no known vulnerability.

### Removed
- **`logs/manufacturing_api.log`**, an empty run log that had been committed;
  `logs/` and `*.log` are now ignored.

## [0.37.1] - 2026-11-10

### Changed
- The Platform and Console pages link to each other from their heroes: how the
  data is built, and what a customer sees.

## [0.37.0] - 2026-11-10

### Added
- A Console page (`/console`, `/ko/console`) and a Console link in the nav: one
  analyst console over every line, where a customer's role decides what they
  see; what each kind of customer gets (narcotics and fraud intelligence,
  financial crime, procurement, manufacturing, and defence and new domains as
  planned), the tools inside, how access works, and what is true today.

### Changed
- The Platform page covers every line, not only fraud and procurement: the
  narcotics and open-source investigation data, domain and IP entities, the
  drug-wallet example, and a pointer to the console.

## [0.36.1] - 2026-11-05

### Changed

- Removed the "public sources only" claims from the About and Method pages, and the
  footer now reads "Built on data collected by Opsight." The procurement pages keep
  theirs, since that data is public.

## [0.36.0] - 2026-11-05

### Changed

- Korea only, with room to expand: the Turkish page and every Turkey claim are
  gone. `/tr/fraud` now redirects to `/fraud`, so shared links still work.
- Claims that did not match what runs are corrected: real-time tracking is now
  nightly, "every line collects every night" is now a nightly schedule, and
  darknet migration tracking is now channel rebrand and disappearance tracking.
  The Korean live badge no longer says 실시간.

## [0.35.3] - 2026-11-02

### Fixed

- After a release, returning visitors could get the new pages with stylesheets their browser had cached for hours
  (Cloudflare allows four), so the 0.35.2 sideways-scroll fix reached them late. The stylesheet links in `Base.astro`
  now carry the site version (`?v=0.35.3`, read from `VERSION` at build), so every release fetches fresh CSS.

## [0.35.2] - 2026-11-02

### Changed

- About page (English and Korean) no longer describes Opsight by its size: "A small platform" is now "A platform that
  says exactly what it knows", "a small team" and "One engineer, stated plainly" are gone, "Small by design" is "Simple
  to start" (작은 / 소규모 팀 / 엔지니어 한 사람 / 의도적으로 작게 likewise). The about Open Graph card is regenerated.
- Inner-page hero art is larger: the art column is as wide as the copy and the line drawings run into the right margin
  on desktop; the lifecycle's last label is no longer clipped.

### Fixed

- Builds could fail before they started: a GitHub runner once served a cached Node 22.23.3, below the 22.23.4 Astro 7.4
  requires. Both workflows (`checks.yml`, `pages.yml`) now set `check-latest: true`, so every run fetches the newest
  22.x, the live deploy included.
- The platform card on the home page showed five layers while the platform has four. It is now drawn in code
  (`PlateDrawing`) with exactly four plates; `line-platform.webp` and its manifest entry are gone (three more renders
  of the same prompt all drew five).

### Added

- `LayerStack` (an isometric stack drawn from the copy, so it always has as many plates as layers; hovering, focusing
  or clicking a plate or a list item lights both and opens its text) and `Terminal` (an illustrative session that
  prints line by line on scroll) in `src/components/editorial/`.

### Changed

- Platform, method and about pages (English and Korean) move to the editorial look: platform with the question as
  before and after, the layers as an interactive stack, the exchange as a step flow; method with the lifecycle as a
  step flow, the object fields, the severity scale and the live / synthetic promise; about with the statement bands.
  Every public page now uses the editorial look; only the unlisted `/design/` reference stays classic. Copy unchanged.

- OpSentry page (English and Korean) moves to the editorial look: hero with an illustrative terminal session that types
  an AI agent's commands and shows the risky ones blocked (labelled "an illustrative session, not recorded output";
  new `demo` copy in both locales), the product facts, why deterministic, the problem, the three layers as a step
  flow, red-team and production evidence, install commands, governance, what gets blocked as chips, plans, other tools
  and the closing actions. Other copy unchanged.

- Manufacturing page (English and Korean) moves to the editorial look: hero with the animated cycle figure, last
  night's pulse, the insight principles, industries as chips with the compliance note, the live agent run (deviation
  chart draws in on scroll), the labelled synthetic examples, demos and contact. Copy unchanged.

- Procurement page and its numbers page (English and Korean) move to the editorial look: hero with the animated bid
  figure, the three live figures, the problem as one large statement, what is collected, the live charts (which now draw
  in as they scroll into view), the should-price calculator, coverage, integrity checks, how it runs and contact. The
  shared tokens are remapped inside `.look-editorial`, so the charts, tables, calculator and agent demo render dark with
  no change to their own code. Copy unchanged.

### Added

- Editorial kit, shared by every page that moves to the editorial look: `PageHero` (copy left, the page's animated
  figure right, a faint signal field behind), `StepFlow` (numbered steps that light up in turn as they scroll in),
  `ChipTabs` (chips switching panels, with arrow keys; without script every panel shows as a list), `LiveFigures`
  (the live, dated, sourced figures; home now uses it too) and `Reveal` (sections fade in on scroll). All motion waits
  for the script and stands still under reduced motion.

### Changed

- Fraud page (English, Korean and Turkish) moves to the editorial look: hero with the animated cluster figure,
  collect / connect / warn / deliver as a step flow, the watchlist cards where the locale sells them, coverage as
  market chips, the five live figures, delivery and contact. Copy unchanged.

### Added

- Editorial look, opt-in per page with `<Base look="editorial">`: `public/design/editorial.css` (dark ground, Montserrat
  headings, wide bands, pill buttons), self-hosted Montserrat in `public/fonts/` (SIL OFL, licence beside it), and
  editorial components in `src/components/editorial/` (signal-field hero, band, line card with a blueprint).
- Blueprint drawings for the five lines in `public/visuals/`, rendered locally with Z-Image from `visuals/manifest.json`
  (`visuals/render.sh`, `visuals/publish.sh`). Invented shapes, never data; they drift slowly under a scanning light
  line, and the motion stops for reduced motion.

### Changed

- Home page (English and Korean) moves to the editorial look: full-screen hero over a seeded field of linked signals
  with the lifecycle as a step line, the four live figures in large type (still live, dated and sourced, dash when
  unread), the five lines as cards with their blueprints, the live/synthetic promise and the contact panel. Copy is
  unchanged apart from a "Scroll" label in each language. Other pages keep the classic look until moved.

### Fixed

- Manufacturing (English and Korean) drew the same machines' cycle deviation twice, once under "Last night, on the
  fleet" and again in "The agent, live", both from `agent-demo.json`. The top section keeps its four numbers and links
  down to the run; the chart lives once, in the agent section with its explanation and verdict table.
- Pages scrolled sideways: `.form input { width: 100% }` outranked `.sr-only`, so the contact form's hidden honeypot
  field was full-width and ran off the right edge. Hidden form fields stay 1px now, and the root hides the scrollbar-wide
  sliver that `.band`'s 100vw adds.

## [0.29.82] - 2026-11-02

### Changed

- Astro 7.3.5 to 7.4.4, the monthly Dependabot update (#59) regenerated on top of 0.29.80: shiki 4.6, devalue 6,
  unifont 1.0 and related patch updates. Astro no longer installs esbuild, js-yaml or ohash, so their lockfile
  entries are gone; the Linux-only @emnapi entries stay, so npm ci keeps working in CI.

## [0.29.80] - 2026-11-02

### Changed

- OpSentry plans (English and Korean): the GitHub Action's CI scans, auto-fix on PR and LLM-assisted review move
  from Team to Community, since opsentry-action 1.1.0 ships them free under Apache 2.0. Team keeps the sandbox
  profile generator, cross-file exfiltration detection, compliance mapping, vertical packs and support.

### Security

- Lockfile refresh to patched undici 8.12.3 (four HIGH advisories, including a certificate validation bypass) and
  vite 8.3.5 (HIGH command injection in launch-editor), with vite's rolldown, postcss and nanoid patch updates.
  The CI security scan flagged both on this release's pull request.

## [0.29.37] - 2026-10-11

### Changed

- Dependency updates from Dependabot #57: bump astro to 7.3.5.

### Security

- Lockfile refresh to patched devalue 5.9.4, sharp 0.35.5, source-map-js 1.2.2 and http-cache-semantics (HIGH advisories flagged by the CI security scan).

## [0.29.12] - 2026-09-30

### Changed

- The docs describe the site as it is: the About, Method, Platform and
  Procurement numbers pages are in `CLAUDE.md`, every live-data file is
  listed, the README says how to develop and build, and CONTRIBUTING no
  longer asks for a hand-edited sitemap (the build generates it).

## [0.29.11] - 2026-09-30

### Fixed

- Sharing `/platform` showed no preview image: its Open Graph card
  (`/og/platform.png`) was never generated. `scripts/og.mjs` now draws it
  and the PNG is committed.
- A nightly refresh of `procurement-numbers.json` or `procurement-cells.json`
  no longer triggers a full Pages build; both are now ignored by the Pages
  workflow like the other live-data files.

## [0.29.2] - [0.29.10] - 2026-09-25 to 2026-09-30

### Changed

- Nightly refreshes of the live numbers (`stats.json` and the procurement
  and manufacturing data files). No page or code change.

## [0.29.1] - 2026-09-25

### Fixed

- The closing note under *Watchlist monitoring* and *Integrity checks* sat
  flush against the last card; it now has the section's spacing.

## [0.29.0] - 2026-09-25

### Added

- **Fraud page: *Watchlist monitoring*** (EN, KO) — identifiers the buyer
  hands over, checked nightly against the whole collection; baseline versus
  new; a count-only mail with the detail behind the buyer's own sign-in; a
  monthly one-page summary; and what "not seen" does not mean. Turkish
  carries no section: that market is not sold.
- **Procurement page: *Integrity checks*** (EN, KO) — related bidders who
  meet in tenders, closed companies still bidding (국세청 status), priced
  bids and awards only (anonymised entrants left out), 법인 only. Methods
  only; no firm is named.
- Home cards for fraud and procurement mention the two.

### Note

- The Korean copy was written by the agent and needs a native read before
  it is merged.

## [0.28.2] - 2026-09-22

### Changed
- The hackathon credit names the event: Snowflake APJ Hackathon 2026, 2nd place (en + ko).

## [0.28.1] - 2026-09-22

### Added
- Numbers page: the tender-size chart — single-bidder share per size band as three small multiples (construction, services, goods), one axis, one hue, direct labels on the ends, hover for awards. The "smaller tender, less competition" slope now reads at a glance; the table stays below it. The agency league stays a table on purpose: its shares are all 90–100% and the names are the content.

## [0.28.0] - 2026-09-22

### Changed
- Manufacturing leads with *Last night, on the fleet*: four live counters (machines watched, flagged abnormal, work orders raised, weeks of data) from `agent-demo.json`, and one chart — six weeks of cycle deviation per machine, flagged machines in the line colour with direct labels, the rest muted, an "approved" reference, hover for the verdict, a table view. Replaces the four static marketing tiles. Counters animate unless the reader prefers reduced motion.

## [0.27.0] - 2026-09-22

### Added
- About gains *Who builds it*: four credits stated as résumé lines — senior solution engineer in manufacturing who worked directly with Fortune 500 OEMs and tier-1 suppliers (no employer named), 2nd place in the 2026 APJ data-platform hackathon for an automated manufacturing workflow, the Korean procurement line, OSINT entity classification. En + ko.

## [0.26.1] - 2026-09-21

### Changed
- Home gains a fifth card, *The layer above the lines*, linking to `/platform`; About's "who" paragraph names the platform layer (en + ko); a neutral `--line-platform` accent.

## [0.26.0] - 2026-09-21

### Added
- `/platform` and `/ko/platform`: the layer above the three lines — the entity layer (11,953 entities, measured 2026-09-21), sanctions screening, the corporate registry and the consortium exchange, with the four-step hash-and-band protocol and a *What is true today* list that says which parts are live, built or waiting on a member. Nav entry in all three locales; sitemap. Written against the internal platform-direction notes; Korean by the agent, needs a read.

## [0.25.0] - 2026-09-21

### Added
- **/procurement/numbers** and **/ko/procurement/numbers** — "Korean public procurement in numbers": uncontested share, per-category 낙찰률 median / middle half / IQR / median bidders (with the range chart), competition depth per size band, and two agency league tables (most / least uncontested, ≥30 awards, framework contracts and 조달청-as-buyer excluded). Every figure from `procurement-numbers.json` (procurement engine, nightly, governed views); public bodies named, no firm anywhere; links to the calculator. Linked from the procurement page's figures section.

## [0.24.0] - 2026-09-21

### Added
- **Should-price calculator** on /procurement and /ko/procurement: category + published estimate (+ optional demanding agency) → what comparable tenders cleared at, from `procurement-cells.json` (procurement engine, refreshed nightly from `analytics.should_price_cell`; same-origin fallback). Honours the thin-cell rule in the UI: agency without a cell falls back to the category-wide figure and says so; `low` cells show the range and withhold the single number; sample size and confidence grade on every result. One ask at the end — the full cell set for that category — posts to Formspree with the cell in the message.

## [0.23.10] - 2026-09-20

### Added
- PR checks gain a `security` job: Trivy over `package-lock.json` (fixable CRITICAL/HIGH fail), closing the `opsight-status` CI-hygiene line for this repo. Versions 0.23.3–0.23.9 were nightly stats refreshes with no changelog entry.

## [0.23.2] - 2026-09-16

### Changed
- Dependencies: bump astro from 5.18.2 to 7.3.2 in the node group across 1 directory (Dependabot).

## [0.23.1] - 2026-09-16

### Changed
- Dependencies: bump the actions group across 1 directory with 4 updates (Dependabot).

## [0.23.0] - 2026-09-16

### Added
- `scripts/sitemap.mjs`: `public/sitemap.xml` is generated before every build from `src/pages/` (lastmod from git); the hand-kept file is gone.
- `scripts/check-dist.mjs` after every build: every internal link must resolve and every indexed page must carry a title, description and canonical. `.github/workflows/checks.yml` builds on every PR (stats pushes excluded). (Audit E19.)

## [0.22.2] - 2026-09-16

### Added
- `.github/dependabot.yml`: monthly dependency updates, grouped into one PR per ecosystem (org audit E17).

## [0.22.0] - 2026-09-16

### Added
- **The manufacturing page shows the autonomous agent's last nightly run**
  ("The agent, live", EN/KO): weekly cycle-deviation curves with the
  flagged machines lit, a verdict table, and one card per flagged machine
  with the hypothesis and the actions taken. Drawn client-side from
  `agent-demo.json` (written by the manufacturing engine, synthetic only;
  shipped by the nightly deploy); the Pages build ignores it. Labelled Synthetic.

## [0.21.1] - 2026-09-16

### Changed
- **Manufacturing lenses renamed to Opsight's own vocabulary:** throughput,
  cycle-time efficiency, utilisation, ROI. "Run rate" and "capacity" are
  product names on the operator's employer's roadmap and no longer appear
  anywhere on the site — copy, worked insights, dashboard titles, or URLs
  (`capacity_dashboard.html` → `utilisation_dashboard.html`,
  `runrate_dashboard.html` → `throughput_dashboard.html`).

### Fixed
- **The supplier-delivery demo named real Korean companies** (Kumho,
  Hyosung, Sejin, Donghee, Sungwoo, Mando, Hanwha, Daesung) — and said
  their delivery was declining. All eight are now plainly fictional
  (Delta Components, Epsilon Plastics, Zeta Tooling, Theta Automotive, Iota
  Metals, Kappa Components, Lambda Parts, Sigma Metal); a real city was
  removed from the narrative. Synthetic data must not carry real names.

## [0.21.0] - 2026-09-15

### Added
- **OpSentry in Korean** at `/ko/opsentry`, so every page on the site is
  English + Korean; the fraud page additionally keeps Turkish for its
  Turkish buyers. Product names, commands, statute and standard names stay
  as they are. Written by the agent; needs a native read.

## [0.20.2] - 2026-09-15

### Changed
- `FORMSPREE_ID` set: the contact form on every page now delivers to the
  operator's inbox via Formspree, with an inline "Sent" confirmation. A
  test submission was accepted (`ok: true`) before release.

## [0.20.1] - 2026-09-15

### Changed
- **Contact panel simplified** on the operator's review: one form in a card
  (email, one line, Send) and under it a single quiet line — "Or write to
  <address>", the address a link that also copies itself on click. The
  Copy-address button, the "open in your mail app" button and the
  fallback sentence are gone. Until `FORMSPREE_ID` is set, Send points at
  the address line instead of composing a mail nobody's browser opens.

## [0.20.0] - 2026-09-15

### Added
- **Formspree delivery for the contact panel.** With `FORMSPREE_ID` set in
  `src/config.ts` (a public form id, not a secret), the one-line form POSTs
  to Formspree in the background and shows "Sent" inline; a honeypot field
  and the page path travel with it. While the id is empty — as shipped —
  the form composes a mail via the visitor's mail app exactly as before,
  and the copy-address and open-in-mail-app options stay either way.
  Labels for sending / sent / failed in EN/KO/TR.

## [0.19.1] - 2026-09-15

### Fixed
- **The "request a sample" buttons did nothing on most desktops.** They were
  bare `mailto:` links, which are silent when the browser has no mail
  handler (anyone reading Gmail in a tab). Every contact section is now a
  `ContactPanel`: the address as a copyable chip with a Copy button, an
  "open in your mail app" link, and the one-line form that composes the
  mail — so a click always leads somewhere visible. No backend, nothing
  stored. Labels in EN/KO/TR (`common.ts`); the address switches to
  `contact@` in one place once the alias exists.

## [0.19.0] - 2026-09-15

### Added
- **Open Graph images, one per page** (`public/og/<page>.png`, 1200×630),
  rendered from an SVG card on the design tokens by `scripts/og.mjs`
  (`@resvg/resvg-js`, dev dependency; run it after changing a title). Every
  page's head now carries `og:image`, its size, `og:site_name` and a
  `summary_large_image` Twitter card, so links preview properly on
  LinkedIn, Slack and KakaoTalk.

### Changed
- **The six manufacturing demo dashboards are on the design tokens.** The
  generated pages keep their markup and Plotly figures; a shared
  `demodashboard/dashboard.css` maps their classes onto the tokens, the
  site nav sits on top with a link back to the manufacturing demos, every
  page opens with the Synthetic badge and sentence, tables scroll on
  phones, and a runtime relayout brings the Plotly figures onto the page's
  ink and surfaces in both themes (trace colours untouched). `noindex`.

## [0.18.0] - 2026-09-15

### Added
- **`/method` and `/about`** (EN/KO), completing the information
  architecture. Method: the five-stage lifecycle, the fields every
  intelligence object carries, the severity ladder that means the same on
  every line, the live/synthetic/pseudonymized rule, sources, and the limits
  we state. About: who, where, how we work, contact, and the honesty
  statement in full. Both in the nav on every page; the home page's second
  action now leads to `/method`.

## [0.17.0] - 2026-09-15

### Added
- **The first live charts**, on the procurement page: the clearing rate
  (낙찰률) by category as a p25–p75 range with the median marked, and the
  last 30 days of notices posted and awards opened as two small multiples.
  Drawn client-side from `procurement-figures.json` (written by the procurement
  engine, shipped and refreshed nightly), read
  from the repo's raw URL like the counts. Marks in the line accent, text in
  ink, native tooltips, a table view under each chart; empty until the
  first nightly writes the file, never invented. The Pages workflow ignores
  the new file so its nightly push costs no build.

## [0.16.0] - 2026-09-15

### Added
- **One illustration per line in the hero**, inline SVG on the design
  tokens, animated with SMIL and hidden under `prefers-reduced-motion`:
  fraud — channels resolving into clusters with shared wallets and accounts
  linking clusters that looked separate; procurement — one tender's bids
  plotted against the published estimate with the winner lit and the
  예비가격 band drawn; manufacturing — the same shift as a "99%" cycle-time
  row versus the downtime row that shows the stops. All shapes are invented
  and unlabelled: nothing on them is a statistic, a handle or a client.
  Home and OpSentry keep the lifecycle diagram.

## [0.15.0] - 2026-09-15

### Added
- **The visual layer, first pass.** A full-bleed navy hero band on every page
  with an animated lifecycle diagram (signals → observations → findings →
  assessments → intelligence; OpSentry shows tool call → detect → prevent →
  sandbox → execute), lit in the page's line accent, SMIL-animated with no
  script and hidden under `prefers-reduced-motion`. One tinted full-bleed
  section per page for rhythm, card and tile hover lift, and stat tiles
  that count up when their live value lands. `HeroBand.astro` and
  `Lifecycle.astro` are the new components; the design layer is at v0.15.0.

## [0.14.0] - 2026-09-15

### Added
- **The OpSentry page, migrated to Astro at `/opsentry`** (English only; a
  Korean mirror is a follow-up). A faithful port of the dense original onto
  the layout: every section kept, the two tiles that had no value now show
  3 / 8 / 203 / 3, the install commands in a table, plan cards with real
  destinations.

### Changed
- The anonymous testimonial ("Solution Engineering Lead, Korean
  manufacturing intelligence startup") is replaced by the plain fact it
  described: used internally at Opsight, deployed ahead of an ISO 27001
  renewal, the incident log and guardrail config answered the auditor.
  Plan prices unchanged. `public/opsentry.html` deleted — every product page
  is now on Astro; only the two redirect stubs and `demodashboard/` remain
  as static files.

## [0.13.0] - 2026-09-15

### Added
- **The manufacturing page, migrated to Astro at `/manufacturing`** with
  `/ko/manufacturing`. The six "insights, not dashboards" blocks, the
  industries, the three worked insights and the honesty statement carried
  over word for word; the worked insights and the six demo dashboards carry
  the Synthetic badge; severity and confidence rendered with the design
  system's badges.

### Removed
- The unsourced "$2 billion was spent on enterprise AI for manufacturing"
  hero line; the ISO/IATF paragraph cut to one sentence with a link to
  OpSentry. `public/manufacturing.html` deleted.

## [0.12.0] - 2026-09-15

### Added
- **The procurement page, migrated to Astro at `/procurement`** with
  `/ko/procurement`. Hero, "The problem", the six Live blocks and the
  coverage blocks carried over; three live dated tiles from
  `procurement-stats.json` (which today reads 82,729 notices against the
  39,679 the old page had pinned in its HTML).

### Removed
- From the procurement page: the maritime "in development" section (SAR,
  AIS, DART) and the vessel/Copernicus disclaimer — the shipbuilding thesis
  is recorded as unsellable and did not belong on the procurement product
  page; "license-clean, sellable footprint" (internal language while the
  licence question is open).

### Changed
- The procurement call to action is the **aggregate sample** (category /
  agency / size band), not "tell us your 사업자등록번호" — a named-firm record
  is the open naming question. `public/procurement.html` deleted (the
  `maritime.html` stub still redirects to `/procurement`).

## [0.11.0] - 2026-09-15

### Added
- **The fraud page, migrated to Astro at `/fraud`** with `/ko/fraud` and
  `/tr/fraud` (Turkish kept: the line's buyers include Turkish firms). Per the
  copy inventory: the nine capability blocks folded into four (collect /
  connect / warn / deliver), implementation names out of the customer copy,
  Turkey described as monitored rather than as a product, five live dated
  tiles from `stats.json`, no pricing (on request), no client reference, the
  "your current vendor" line kept, one action (sample report).
- `src/i18n/common.ts` (nav, footer, live labels per locale) and a
  page-agnostic `Base.astro` with hreflang for every locale a page has;
  `LiveStats.astro` as the one runtime stats fetch.

### Changed
- `public/intelligence.html` is now a redirect stub to `/fraud`
  (canonical + meta refresh + `noindex, follow`), kept for links already
  shared. Sitemap lists `/fraud`, `/ko/fraud`, `/tr/fraud`.

## [0.10.0] - 2026-09-15

### Added
- **The site moves to Astro, one page at a time, starting with the home page**
  (`src/pages/index.astro`, `src/pages/ko/index.astro`) — the first page
  built on the design layer, bilingual by construction (English at `/`,
  Korean at `/ko/`, `hreflang` pairs, a language switch in the nav), with
  every figure read live and dated (entities and clusters from `stats.json`,
  notices and awards from `procurement-stats.json`), one action (request a
  sample — a mailto with no backend), and the site-wide honesty statement.
  Korean copy needs a native read before the professional launch.
- **GitHub Actions build for Pages** (`.github/workflows/pages.yml`): builds
  `dist/` on source pushes to `main` and deploys it. The nightly stats push
  is excluded by path, so it costs no Actions minutes.

### Changed
- Every not-yet-migrated page (`intelligence`, `procurement`, `manufacturing`,
  `opsentry`, the `maritime` redirect, `demodashboard/`, `design/`, `CNAME`,
  `favicon.svg`, `robots.txt`, `sitemap.xml`) now lives under `public/` and
  is served verbatim, unchanged. The old home page is kept as
  `public/index-legacy.html` until the new one has been read in both
  languages.
- `intelligence.html` and `procurement.html` fetch their live figures from
  the repo's raw URL instead of the site root, so the numbers keep moving
  every night without a site build.
- `sitemap.xml` lists `/ko/`.
- `CLAUDE.md` and `CONTRIBUTING.md` describe the Astro layout, the
  page-by-page migration rule, the raw-URL stats path and the new commands.

## [0.9.1] - 2026-09-15

### Removed
- **The fraud page's pricing section** (Early Warning "from ₩1,000,000",
  wallet feed "from ₩2,000,000"). Operator decision 2026-09-15: no priced
  tiers in public until a price has been tested on a real buyer; pricing is
  quoted on request. The CSS block went with it.
- **"Trusted by a Korean government security agency"** on the fraud page,
  replaced (EN/KR/TR) with a statement about the numbers themselves:
  collected every night, every figure from the live store, dated. A client
  reference stays out of public copy unless the client has agreed to it.

### Added
- The fraud page's "By The Numbers" block now shows the date `stats.json`
  was written (`last written 2026-09-15`), read from the file's `updated`
  field — the first page-level application of the "every number is live or
  labelled" rule.

## [0.9.0] - 2026-09-15

### Added
- **The design system** (`design/tokens.css`, `design/components.css`) and its
  reference page at `/design/`. One shared layer for the site, the hackathon
  copilot, the fraud console, the alert mail and the finding PDF: the navy
  anchor, one accent per intelligence line (fraud / procurement /
  manufacturing — validated as a set for colour-vision separation in both
  themes; OpSentry keeps the brand navy), reserved severity and live/synthetic
  status colours, a dark theme defined from the start, tabular figures
  everywhere, and a deliberately short component list. The page renders every
  token and component in both themes with a toggle, and reads its swatches
  from the live computed tokens so it cannot drift. Unlisted (`noindex`, not
  in the nav or sitemap): it is a reference, not a product page. Phase 1 of
  the internal website and app UX plan; no existing page
  changes yet.

### Changed
- Routine `stats.json` refreshes v0.8.1–v0.8.77 (2026-08-10 → 2026-09-15),
  grouped here per the changelog convention.

## [0.8.0] - 2026-08-10

### Added

- **The curated wallet feed is priced: from ₩2,000,000 per month, per market.**
  Sold as a subscription rather than a snapshot, which is the deliberate choice
  here. `SELLABILITY_MAP.md` is explicit that the address count cannot carry a
  volume price and that the feed must never be sold as "thousands of wallets";
  a monthly subscription prices the *maintenance* — nightly collection,
  cross-market corroboration, curation — instead of the row count, and turns
  the one exchange-ready asset into recurring revenue against a company that
  currently has none.

  **No address counts appear on the page**, deliberately. Any published count
  invites a buyer to divide the fee by it, which is precisely the volume framing
  the map warns against; and a count is a snapshot of a list that changes
  nightly, so it would be stale the day after it shipped. The copy carries the
  claim that matters instead — every address is one we would defend
  individually.

  The two cards now sit in a 2-up grid that collapses to one column under 700px.

### Changed

- The note under the pricing cards no longer lists the wallet feed as "scoped
  per buyer" — it has a number now.

## [0.7.0] - 2026-08-10

### Added

- **A published price on the fraud page.** Until now only OpSentry carried a
  number and the other three verticals said "email us", which for an unknown
  vendor means no inbound at all — the buyer cannot tell whether they are
  looking at a ₩500k tool or a ₩50M engagement, so they don't write.

  Early Warning is quoted at **from ₩1,000,000 per month**, in all three
  languages the page supports. "From" is deliberate: the figure is a floor that
  filters buyers who were never going to pay, without anchoring a price that
  has never been tested on a real one — every non-OpSentry number in
  `SELLABILITY_MAP.md` is still labelled *proposed*. Final price is stated to
  depend on markets in scope and delivery channel, which is true and leaves
  room upward.

  A note under the card covers the wallet feed, bank risk brief and managed
  package as scoped per buyer, with the promise that asking produces a number
  rather than a discovery call.

  Early Warning was chosen to carry the first public price because it is built,
  runs nightly, needs no new collection, and is the difference between project
  revenue and recurring revenue.

## [0.6.0] - 2026-08-10

Prompted by an outside reader who was sent the link and reported back what they
saw. Everything here is something a first-time visitor notices before reading a
word of the content.

### Changed

- **The procurement page is at `/procurement`, not `/maritime`.** The product is
  Korean public procurement; the URL said maritime, `og:url` said maritime, and
  the homepage card wore an anchor (⚓). Anyone sent the link saw a shipping word
  and a boat icon on a public-tender product before seeing anything else. The
  file is renamed, `og:url` corrected, a `rel=canonical` added, and the card icon
  is now a neutral geometric mark consistent with the other three.
- **The homepage is four domains, not five.** "Defense Intelligence — Coming
  Soon" advertised something unbuilt; on a one-person company it reads as an
  unfinished hobby rather than a roadmap, and it added no value a buyer could
  act on. Removed, along with the now-dead `.group-divider`, `.service-card.soon`
  and `.badge-soon` CSS and the empty section wrapper.
- **The domain cards are a 2x2 grid.** Four cards in a three-column grid left one
  stranded alone on the second row, which reads as a missing card rather than a
  layout.
- The homepage `description` and `keywords` no longer say "maritime"; they name
  Korean public procurement, 나라장터 and KONEPS, which is what the page is about
  and what anyone would search for.

### Added

- **`maritime.html` is now a redirect stub** — `rel=canonical`, a meta refresh,
  `location.replace` so it leaves no back-button trap, and `robots: noindex,
  follow`. Links to the old URL are already out in the world, and GitHub Pages
  serves static files and cannot issue a real 301, so this is the honest
  substitute. **Do not delete this file.**
- **A favicon.** All five pages previously shipped none, so every tab showed the
  browser's blank default page icon — including in the tab of whoever was sent
  the link. `favicon.svg`, referenced from every page.

### Fixed

- `sitemap.xml` pointed at `/maritime` and carried a `lastmod` of 2026-06-11 on
  every URL, two months stale on a site whose selling point is nightly data.
- An HTML comment in the page source named the internal engine repo. The rule
  that internal names stay out of customer-facing copy applies to view-source
  too.

## [0.5.0] - 2026-08-08

### Added

- **The procurement figures are live.** They were hardcoded HTML pinned on
  2026-08-07; two nightlies later the real notice count was ~4,300 higher, so the
  page understated by about 10% and worsened daily. The page's central claim is
  *collected nightly* and the evidence it offered was three numbers that visibly
  never moved.

  `maritime.html` now fetches `procurement-stats.json`, written nightly by
  the procurement engine and deployed by the nightly stats deploy.
  Six elements update from one payload — the three stat blocks and the three
  prose mentions, which previously had to be edited in six places by hand.

- **An "as of" line under the figures.** Undated numbers are what made the stale
  ones misleading rather than merely old. It appears only once real data has
  arrived, so a date is never shown without figures to date.

- `procurement-stats.json` is seeded with the values that were already on the
  page and their true date, so the page gains its "as of" line immediately
  rather than at the next nightly.

### Changed

- **The meta description no longer quotes counts.** JavaScript cannot refresh a
  meta tag for a crawler that does not run it, so a figure there is stale the day
  after it is written with no way to fix it. It describes the product instead.

### Notes

The hardcoded numbers stay in the HTML deliberately, as the fallback: a failed
fetch shows the last known-true values rather than blanks.


## [0.4.1] - 2026-08-08

### Changed

- **Nav labels are consistent: Home · Fraud · Manufacturing · Procurement ·
  OpSentry.** "Fraud Intelligence" was the only two-word entry, which read as
  though that line were the intelligence product and the others something else.
  Opsight Intelligence is the parent brand; repeating it inside one child label
  weakens it rather than reinforcing it.

- **"Maritime" → "Procurement" in the nav**, for the same reason v0.4.0 changed
  the brand line. The label pointed at a page that now reads OPSIGHT PROCUREMENT
  everywhere else on it, so leaving it would have reproduced one level down the
  exact mismatch v0.4.0 fixed. The href stays `maritime.html` — the URL is live
  and existing links must keep working.

Applied across all five pages; the per-page `class="active"` state is preserved
on each.

### Not changed

The homepage service cards still read "Fraud Intelligence", "Manufacturing
Intelligence", "Procurement Intelligence", "AI Governance", "Defense
Intelligence". Those are full service names in a context that has room for them,
and they are already consistent with each other. The nav is a different job — it
wants short labels — so the two are not in conflict.


## [0.4.0] - 2026-08-08

### Changed

- **The procurement sub-brand is `OPSIGHT PROCUREMENT`, not `DRYDOCK`.** The page
  content was rewritten for procurement on 2026-08-07 but the product name was
  left behind, so the page said "drydock" — a dock drained of water to work on a
  ship's hull — above an offer about Korean public tenders.

  The site's own convention settles it: sub-brands here are descriptive
  (`OPSIGHT MANUFACTURING`), with one genuine product name (`OPSENTRY`, which is
  actually installable via brew and pip). `DRYDOCK` was the only codename and the
  only one that described the wrong thing.

  Changed in 8 places: page title, meta description, og:title, twitter:title, the
  brand line, the mailto subject, the keyword list, and the card on the index.

- **`drydock` stays internal and stays out of customer-facing copy.** It is the
  Python package, the database, `DRYDOCK_DATABASE_URL`, the venv and CI config
  across two repos — renaming that is real churn for no customer benefit, and an
  internal codename differing from a product name is ordinary. The data path a
  customer touches never carries it either: procurement artifacts publish to the
  bus as `source: koneps`.

- `CLAUDE.md` no longer describes this page as satellite-radar shipbuilding
  intelligence. It records why the filename is still `maritime.html` (the URL is
  live) and points at the sellability map
  before anyone restores the SAR thesis.


## [0.3.1] - 2026-08-07

### Changed

- **The manufacturing insight examples no longer read as client results.** The
  section was headed *"Real, unedited AI output from a live analysis run"* above
  three cards naming equipment (DCM-401, PRESS-201, STAMP-503) and quoting
  precise figures — 516 stops, 121 hours of downtime, an 18,618-part loss,
  $2,100–$2,520/yr.

  The AI output genuinely is real and unedited. **The data underneath is
  synthetic.** The manufacturing engine's sample-data README states it
  plainly — *"No real customer data; all suppliers / equipment / parts are
  fictitious"* — and DCM-401 is an authored archetype in
  `demo_stories_text.py`, the deliberate "false hero" of the demo tour.

  Named machines beside dollar impacts invite the reading that a real factory
  was analysed, and the word "Real" was doing exactly that work. The subtitle
  now says the run is on our synthetic demo dataset, and a note above the cards
  states outright that these are not client results and the equipment is
  fictitious.

  What the note keeps is the genuine strength: the analysis, the quantified
  impact and the ranked actions are exactly what the engine produces, unedited,
  and it can be rerun live. That is a checkable claim, which an unattributable
  case study is not.

- The Interactive Demos subtitle says the dashboards run on the same synthetic
  dataset, so the two sections agree.

### Notes

Unlike the maritime page, the rest of this page needed no change. It is an
**offer** rather than a claim of observation — "send us one Excel file", 48-hour
first insights, zero IT setup — and a service that runs on the client's data
does not need data of its own. The four lenses, the dashboards and the engine
all exist. The overreach was confined to one subtitle.


## [0.3.0] - 2026-08-07

### Changed

- **The maritime page now leads with what actually collects.** Every headline
  capability it advertised — Dock Occupancy (SAR), Sea-Trial Events (AIS),
  Filings & Contracts (DART) — is backed by **zero rows** in the live database,
  while the one maritime capability that runs nightly appeared as three words
  inside a bullet.

  The page now separates **Live** from **In development**, with a status pill on
  every capability so a reader never has to guess which claims are backed by
  data collecting today:

  - **Live** — 39,679 tender notices, 25,884 awards with winning price and
    낙찰률, 31,174 individual bids named per company, 기초금액 estimates with the
    예비가격 band, agency concentration, and stated data-quality handling.
  - **In development** — SAR occupancy, AIS sea-trials and DART filings, each
    labelled as built-but-not-collecting rather than presented as a service.

  The SAR card says plainly that validation so far does not support it as a
  commercial signal and that we will not sell it until it does. That matches the
  engine's own analysis (occupancy vs revenue pearson −0.57, 2 of 11 yards
  SAR-legible), which the previous copy contradicted.

- **Coverage rewritten from yards to buyers.** "Geoje, Ulsan, Yeongam, Busan
  monitored scene by scene" described monitoring that is not happening; it now
  describes the public bodies actually in the data, nationwide coverage, and why
  공사 is deliberately excluded from bidder enrichment.

- **Meta tags, keywords and the homepage card updated to match.** Search results
  and link previews carried the satellite framing too, and the homepage still
  described maritime as "shipbuilding activity from satellite radar" — the two
  pages would otherwise have contradicted each other.

- The Copernicus attribution is kept but scoped to the in-development satellite
  work rather than implying live use.


## [0.2.10] - 2026-08-01
### Fixed
- **`CLAUDE.md`:** documented `maritime.html`, which shipped in `0.2.0` but was never
  added to the Project Overview. Corrected the `manufacturing.html` description, which
  still described the superseded OEE-dashboard positioning. Vertical count corrected
  from three to four throughout.

### Added
- **`CLAUDE.md`:** notes on the per-page accent-color convention, the duplicated nav
  markup, `sitemap.xml`'s extensionless URLs, and the unversioned `pre-push` branch guard.

## [0.2.9] - 2026-08-01
### Added
- `CHANGELOG.md` and `CONTRIBUTING.md` establishing the Git Flow, semantic versioning,
  changelog, and documentation policy for this repository.

### Changed
- `CLAUDE.md` gains a Conventions section pointing at the contributing guide.

## [0.2.5] - [0.2.8] - 2026-07-27 to 2026-08-01
### Changed
- Routine `stats.json` live-number refreshes.

## [0.2.4] - 2026-07-27
### Changed
- `stats.json` refreshed from the 2026-07-27 run.

## [0.2.0] - 2026-06-11
### Added
- **`maritime.html`:** new maritime vertical page.

### Changed
- Platform reframe across the site.
- Manufacturing positioning repositioned around insights and cross-industry reach.

## [0.1.0] - 2026-06-11
### Added
- `VERSION` file, establishing semantic versioning and the Git Flow branch model for
  the site.

## [0.0.4] - 2026-04-15
### Changed
- **`opsentry.html`:** reframed around the three-layer defense pitch and added the
  sandbox section.

## [0.0.3] - 2026-04-11
### Fixed
- **`opsentry.html`:** corrected a stale "157 automated tests" claim in the Community
  tier; test counts now read 168 (101 functional + 67 adversarial) for OpSentry 1.8.0.

## [0.0.2] - 2026-04-09
### Changed
- Rebranded AgentGuard to **OpSentry** across the entire site.
- Rebranded Fraud Intelligence to Threat Intelligence on the homepage.

### Added
- **`opsentry.html`:** red team section, expanded feature list, and additional install
  methods.

## [0.0.1] - 2026-04-01
### Added
- Initial static site: homepage plus the Intelligence and Manufacturing vertical pages,
  `CNAME`, `robots.txt`, `sitemap.xml`, and the `demodashboard/` demo pages.

[Unreleased]: https://github.com/opsight-intelligence/opsight-website/compare/v0.39.1...HEAD
[0.39.1]: https://github.com/opsight-intelligence/opsight-website/compare/v0.39.0...v0.39.1
[0.2.10]: https://github.com/opsight-intelligence/opsight-website/compare/v0.2.9...v0.2.10
[0.2.9]: https://github.com/opsight-intelligence/opsight-website/compare/v0.2.8...v0.2.9
[0.2.4]: https://github.com/opsight-intelligence/opsight-website/compare/v0.2.0...v0.2.4
[0.2.0]: https://github.com/opsight-intelligence/opsight-website/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/opsight-intelligence/opsight-website/releases/tag/v0.1.0
