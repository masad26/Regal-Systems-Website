# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

This is a **living document**. When a decision below changes — a different CMS, a renamed collection, a new page — update this file and the relevant `.claude/rules/*.md` file in the same change. A stale CLAUDE.md is worse than a short one.

## Project overview

**Status (August 2026): early build phase.** The Next.js frontend is scaffolded, the `(marketing)` route group holds the homepage and the first lane page (`/game-development-outsourcing`), and shared SEO helpers (`generateMetadata`, JSON-LD builders) are live in `lib/seo/` — the rest of this file's architecture (Payload CMS, collections, remaining routes) is the decided target, not yet built. See "Current implementation state" below for exactly what exists today.

The site being planned is a new agency website whose primary purpose is **generating client inquiries**, not showcasing work for its own sake. It serves two audiences on one site, positioned differently for each:

- **Indie game developers** seeking outsourced development help
- **Startups** needing app/product development

The value proposition, competitive positioning, and service lines for each audience are decided in [`.claude/rules/content-strategy.md`](.claude/rules/content-strategy.md) — read that before writing any marketing copy or defining a new page.

**Brand:** Regal Systems ("Coding Your Ideas"). Identity assets — logo lockup (light/dark variants), color, and typeface — live in `brand-assets/` and are binding, not a starting point to riff on. Primary color is navy `#2F3A65`; a muted regal gold is the paired accent. Brand typeface is Metropolis; Poppins is the approved Google Fonts substitute where Metropolis can't be self-hosted (e.g. Artifact previews). Full rationale for the gold accent and font substitution is in the **Homepage** design artifact (linked below) — read it before touching brand colors or type.

Note: the tagline in the actual logo artwork (`brand-assets/logo/320b-01.png` etc.) reads "Coding Your Ideas" — treat the logo file as authoritative over `LOGO COLOUR & FONT (1).pdf`, which shows the earlier "Coding Your Future" wording and is stale.

## Tech stack

| Layer | Choice |
|---|---|
| Language | TypeScript |
| Framework | Next.js (App Router) — scaffolded at **16.3.1**, the current stable release; the Build Plan's "Next.js 15" was written before 16 shipped, same App Router architecture either way |
| CMS / backend | Payload CMS 3, **embedded** in the Next.js app (admin panel at `/admin` — same codebase, deploy, and database, not a separate service) — **not installed yet**, see status below |
| Database | SQLite for local dev (`@payloadcms/db-sqlite`, zero-setup — chosen because no Docker/Postgres is available in this environment); **PostgreSQL (Neon or Supabase) remains the production target** — swapping the adapter is a one-line config change, collections don't change |
| Styling | Tailwind CSS v4 (CSS-first `@theme` config in `app/globals.css`, not a `tailwind.config.js`) |
| Media storage | Vercel Blob (or S3-compatible) |
| Hosting | Vercel |
| Testing | Playwright, scoped to conversion-critical flows — not yet added as a committed suite (see status below) |
| Analytics | PostHog (US Cloud, project 783946), initialized in `instrumentation-client.ts`, settings in `config/analytics.ts`. Traffic goes through a `/ingest` reverse proxy (rewrites in `next.config.ts`) so the CSP stays `connect-src 'self'` and ad blockers don't drop events. Off in `npm run dev` unless `NEXT_PUBLIC_POSTHOG_DEV=1`. Localhost is excluded by the project's test-account filter. **Consent:** `proxy.ts` sets an `rs_cr` cookie from Vercel's `x-vercel-ip-country` header; EU/EEA/UK/CH visitors start opted out and see `components/analytics/cookie-consent.tsx` (Accept/Decline, equal weight) before anything is sent or stored. Everyone can change their choice via the "Cookie settings" link in both footers. Logic in `lib/analytics/consent.ts`; `?consent_test=1` forces the banner for testing |
| Email delivery | Resend, called from Next.js server actions in `lib/email/resend.ts` — sends estimator/contact lead details to `contact@regalsystemstech.com` |

Chosen over WordPress because the SEO strategy (see below) needs precise per-page-type schema markup and Core Web Vitals control that's friction-heavy to enforce through a plugin-driven CMS. Sanity is the fair alternative to Payload if a hosted editor UX matters more than self-hosting. Full rationale lives in the discovery-phase **Build Plan** artifact (linked below).

## Architecture overview

**Target:** one Next.js app, two halves, one database — public route segments render content, Payload collections hold it. Content flow: admin publishes in `/admin` → a Payload `afterChange` hook calls Next's `revalidatePath` → the page re-renders server-side on next visit. No rebuild, no redeploy.

```
app/(marketing)/            # public routes — home, both lane pillars, case studies, blog, estimator
app/(payload)/admin/        # Payload admin UI mount point
collections/                # CaseStudies, BlogPosts, Testimonials, PricingBands, Media
components/marketing/       # server components
components/ui/               # shared primitives
lib/seo/                    # generateMetadata helpers, JSON-LD builders
```

Full folder tree, the collection field schema, and the data-access pattern are in [`.claude/rules/architecture.md`](.claude/rules/architecture.md).

### Current implementation state

What actually exists right now, so the target diagram above isn't mistaken for what's built:

```
app/
  layout.tsx                              # root layout — Poppins + JetBrains Mono via next/font, metadataBase + title template
  globals.css                             # brand tokens (light + prefers-color-scheme dark) as Tailwind v4 @theme; dark mode uses neutral
                                          # charcoal bg/surface/border (since 2026-12-16), not navy, so the navy bands stand out at night; fixed navy/navy-deep
                                          # tokens for the dark homepage bands (same in both themes); motion utilities: animate-float,
                                          # animate-glow-pulse, marquee-track, .hl (gold highlighter), .reveal (scroll-driven rise via
                                          # animation-timeline: view(), skipped where unsupported); all off under prefers-reduced-motion
  icon.png                                # favicon, from brand-assets/logo
  (marketing)/
    page.tsx                              # homepage — assembles the components/marketing/* sections below, own generateMetadata + Organization/BreadcrumbList/FAQPage JSON-LD
    game-development-outsourcing/
      page.tsx                            # game lane page — own generateMetadata + Service/Organization JSON-LD; hero, track record,
                                          # 5 game problem cards, how it works, engagement models, case studies, testimonials, CTA band
      [problem]/page.tsx                  # 5 game problem offer pages (see "Problem offer pages" below)
    startup-app-development/
      [problem]/page.tsx                  # 2 startup problem offer pages (see "Problem offer pages" below)
      page.tsx                            # startup lane page — own generateMetadata + Service/Organization JSON-LD. Rebuilt 2026-12-16 to match
                                          # the homepage: navy startup-hero (2 problem links + free scope report CTA), services-by-problem lane="startup",
                                          # startup-process (named 4 steps), startup-engagement, the 2 startup case studies, CtaBand lane="startup"
    case-studies/
      page.tsx                            # index — lists all content/case-studies.ts entries as cards
      scary-neighbor-10-stops-to-2/page.tsx # media-heavy audit case study with its own layout; copy in content/scary-neighbor.ts, media in
                                          # public/case-studies/scary-neighbor/. Featured on the index; its closing CTA is the free
                                          # Revenue Leak Report (/estimator?offer=not-earning) since /d1-audit was removed
      [slug]/page.tsx                     # detail page — generateStaticParams + dynamicParams=false (404s unknown slugs), Article JSON-LD;
                                          # where it started / what we did / result, optional client-approved video, lane-matched CtaBand
    estimator/
      page.tsx, actions.ts                # "Free project review" (URL kept as /estimator so existing links work). Since 2026-12-15 the form has
                                          # four fields: name, email, "What problem are you facing?" (a dropdown of the 7 problem offers plus
                                          # "Something else, or not sure") and optional project details. Picking a problem shows what its free
                                          # first step contains and renames the button. ?offer=<key> pre-picks the problem; older
                                          # ?service=<value> links map to an offer (offerKeyForService). Lead email: Problem, Offer, Service,
                                          # details. Page: navy-deep hero, steps, a client quote, count-up track record; success screen
                                          # has a gold tick burst (honeypot submit shows it without sending, handy for testing)
    new-year-sale/
      page.tsx, actions.ts                # New Year Flash Sale landing page for Google Ads (2026-12-23, temporary, noindex, not in the sitemap or
                                          # nav): first 5 signups before Dec 31 get 5 items free, no paid project needed. The signup counter is
                                          # edited by hand: SIGNUPS_DONE in config/new-year-sale.ts, then push to main. The form
                                          # (components/marketing/new-year-sale-form.tsx) closes itself at 5 or at the deadline and reports the
                                          # same Google Ads conversion as /estimator. Items and prices must match the ad creatives.
                                          # Delete the page, config, form and og image once the sale is over, with a redirect to /estimator
    privacy/
      page.tsx                            # privacy policy: forms (Resend), PostHog analytics + recordings, cookie/storage table, processors, rights.
                                          # Must stay in step with what the site actually collects; bump LAST_UPDATED when it changes.
                                          # Linked from the consent banner and the site footer.
components/
  marketing/       # site-header (+ site-nav-links client component: Home, an "Offers" menu that expands on click
                   # to list all 7 problem offers with their free first step, Case Studies; the
                   # Game Dev / Startups links were replaced 2026-12-15, lane pages stay linked from the menu
                   # and footer; below md the same links live in a menu-button panel), hero (+ hero-eyebrow client component; navy-deep since 2026-12-15 with a tilted,
                   # floating wall of 9 shipped game icons, download/live-games badges and testimonial avatars; since 2026-12-16 a
                   # "Where's your game at?" row of 5 short problem links (each opens its offer page, data-event hero_problem_<key>)
                   # plus a small startup-lane link, so visitors find their problem in the first screen;
                   # the icon wall is desktop-only), home-proof-strip
                   # (count-up track-record stats via count-up.tsx, a looping marquee of all 12 shipped Google Play
                   # game icons, Scary Neighbor line, Upwork link; sits right under the hero; pillars-strip was
                   # removed 2026-12-15 as redundant), problem-icon (inline SVG icons for the services cards),
                   # services-by-problem (replaced lanes-section 2026-12-15: services grouped by the
                   # visitor's problem, "My game is stuck" etc., game group first, prices read from
                   # content/services.ts, a navy "Not sure which?" card links to the free review),
                   # how-it-works (navy-deep band; named 4-step process after services: Review, Quote, Build, Ship;
                   # promises must match /estimator and the offer pages: 24h plan, fixed quote, NDA on request), pricing-preview (6th homepage section: 4 starting-price cards read from content/pricing.ts, free-review bar; no link to /pricing), home-testimonials (7th: 3 attributed client quotes with photo, role, company and a highlighted specific claim; data in content/testimonials.ts, photos in public/testimonials/), home-faq (8th: objection-handling FAQ in native <details>, same items emitted as FAQPage JSON-LD on the homepage; data and the owner-confirmed facts behind it in content/home-faq.ts), cta-band (9th/closing, navy-deep band, shared by home, lane, pricing and case-study pages: one main review button + two lighter options, email one question or book a 30-min Calendly call from config/d1-audit.ts; lane="startup" swaps in startup copy on /startup-app-development), site-footer, case-study-card
                   # (shared by the case-studies index, home-case-studies, and
                   # game-dev-case-studies), home-case-studies (5th homepage section, rebuilt 2026-12-15 from real Upwork contracts in the "Case studies from real contracts" Claude Doc: featured strategy-game demo with the client-approved YouTube video, plus 4 before/after cards; data and its rules (no client names or amounts without consent, no casino work) in content/home-case-studies.ts),
                   # game-dev-hero (navy, free-review CTA like the homepage), game-dev-engagement,
                   # game-dev-case-studies (all game-lane case studies). Since 2026-12-16 the game lane page
                   # reuses home-proof-strip, services-by-problem (lane="game": only the 5 game offer cards),
                   # how-it-works and home-testimonials; their `source` prop prefixes data-event names
                   # (home_* vs game_*). game-dev-stats and game-dev-services were removed,
                   # startup-hero, startup-process, startup-engagement (startup-services was removed 2026-12-16;
                   # game-dev-case-studies takes lane="startup" for the startup page),
                   # estimator-form ('use client', honeypot + useActionState; the /contact page and contact-form were
                   # removed 2026-12-15: /contact 308-redirects to /estimator, and every "Book a call" button opens
                   # Calendly in a new tab via bookCallHref in config/contact.ts)
  ui/              # button.tsx (variants incl. gold-bright and ghost-navy for navy surfaces)
content/
  case-studies.ts  # interim hardcoded case study data: 6 real Upwork contracts (4 game, 2 startup), rebuilt
                   # 2026-12-15 from the "Case studies from real contracts" Claude Doc
                   # (https://claude.ai/artifact/DJhS1cqDjU9u7Pcv3AR8Zy). No client names, photos or amounts until
                   # the client agrees; no casino work; only results on record. Old slugs 308-redirect via
                   # retiredCaseStudySlugs + next.config.ts redirects()
  problem-offers.ts # one Hormozi-style offer per homepage problem card: pain, free first step, value equation,
                   # 4 steps with "you do / it costs", worries + fixes, stack, bonuses, guarantee, price, proof.
                   # Owner-confirmed rules in its header comment (no scarcity, no extra guarantees without asking)
  services.ts      # estimator's service-line list — value/label/lane/billing type (hourly/tiered/flat/custom/free)/priceNote; real pricing supplied by the user
  shipped-games.ts # homepage proof strip data: track-record stats + shipped games. Download counts are
                   # Google Play's "X+" floors across both studio accounts (17th Game Street, Fork Studio)
                   # plus client apps, checked 2026-12-15; "$300K+" is what clients paid us, not client revenue.
                   # Icons self-hosted in public/games/ (CSP img-src is 'self')
  testimonials.ts  # homepage testimonials, shaped like the future Payload Testimonials collection. Quotes are
                   # verbatim from content/case-studies.ts (gaps marked with …); names, titles, companies and
                   # photos checked on LinkedIn 2026-12-15; all three clients gave permission to be named with photo
                   # here (confirmed by the owner 2026-12-15), which doesn't extend to naming them in case studies
  pricing.ts       # tiers and flat/hourly rates, read by the homepage pricing-preview (the /pricing page itself was removed 2026-12-16)
proxy.ts                   # Next 16 "proxy" (formerly middleware): sets the rs_cr consent-region cookie
instrumentation-client.ts  # PostHog init (opted out by default where consent is required) + global [data-event] click tracking + first-touch attribution (localStorage rs_first_touch)
config/
  analytics.ts     # PostHog public token, enable flag
lib/
  analytics/       # lead-context.ts (client: hidden form fields with first-touch source + session replay URL),
                   # lead-context-lines.ts (server: turns them into "Source / Landing / Referrer / Replay" lines in the lead email)
  seo/             # constants.ts (SITE_URL/SITE_NAME; www.regalsystemstech.com since 2026-12-16, because the apex 308s to www), json-ld.tsx (<script> renderer),
                   # organization.ts, breadcrumb.ts, service.ts, article.ts, web-application.ts, faq.ts — schema builders per seo.md's table
  email/
    resend.ts      # sendLeadEmail() — Resend client; FROM/TO resolved from RESEND_FROM_EMAIL/CONTACT_EMAIL_TO env vars with safe fallbacks
public/brand/      # logo-navy.png, logo-white.png, mark-navy.png — copied from brand-assets/logo
public/og/default.jpg # 1200x630 link-preview image for every page (set in app/layout.tsx openGraph + twitter); the Scary
                   # Neighbor case study uses its own. Rendered 2026-12-16 from a temporary page in the hero's design and
                   # screenshotted with headless Chrome; redo that way if the headline or stats change.
                   # The 7 offer pages and /startup-app-development have their own cards, public/og/<slug>.jpg
                   # (added 2026-12-16): headline, the free first step and what's in it, and the price. Wired
                   # through lib/seo/social.ts (socialImageMetadata), which re-sends siteName/locale/type because
                   # Next replaces the root openGraph object. Regenerate if an offer's free step or price changes
```

Not yet built: the `(payload)` route group, Payload itself (no `collections/`, no `/admin`), and the `/blog`, `/blog/[slug]`, and `/about` routes. `/game-development-outsourcing`'s stats (since 2018, 40+ Upwork projects, 3,000+ hours, $300K+ revenue, Top Rated Upwork status, 2 Play Store accounts managed), Unity-first engine positioning, are real business facts supplied directly by the user, not placeholders. Of the 6 case studies, 4 are `lane: "game"` (shown on the game lane page) and 2 are `lane: "startup"` (the app rescue and the 3D-world takeover); the startup lane page shows the 2 startup ones (since 2026-12-16).

Pricing is real, not placeholder: $30/hour for Co-Development & Production Support, QA, and Dedicated Product Team; tiered fixed-fee for Full-Cycle Game Development ($5k/$10k/$20k) and MVP Development ($8k/$15k/$30k+); a flat $1,000 for Porting (conditional on a bug-free, performance-ready build, otherwise QA's hourly rate applies first); free for the Product Scope Sprint (24-hour turnaround report, no charge); custom-quoted for Art/Animation/VFX and AI Feature Integration. See `content/pricing.ts` and `content/services.ts`.

Analytics: any element with `data-event="..."` becomes a PostHog event of that name (global click tracking in `instrumentation-client.ts`); every page gets pageviews and these clicks. The review form (/estimator) sends lead context with each lead email (first source, landing page, referrer, replay link via `lib/analytics/lead-context*.ts`) and fires `review_request_submitted` (`review_form_error` on errors).

Removed pages (owner's decision, 2026-12-16): `/pricing`, `/puzzle` and `/ai-course` were deleted and now 404 on purpose; `/d1-fix` and `/d1-audit` (the $500 Day One Fix List, removed the same day) 308-redirect to `/game-development-outsourcing/game-monetization-ads-in-app-purchases` (next.config.ts). Contact email, Calendly and Upwork links now live in `config/contact.ts`. Published prices still show on the homepage pricing cards and on each offer page. Don't bring these pages back without asking.

Winter theme (added 2026-12-23, seasonal): `components/marketing/winter.tsx` draws string lights, falling snow and snowy hills on the navy heroes (home, both lane pages, all offer pages), snow and hills on `CtaBand`, snow caps on some of the homepage game icons, and lights only on /estimator and /new-year-sale so nothing moves behind the forms. Dates and the on/off switch are in `config/winter.ts`; the date is checked in the visitor's browser, so it switches itself off on 2027-02-01 without a deploy. Decoration only: aria-hidden, no layout shift, still under prefers-reduced-motion. CSS is the "Winter theme" block at the end of `globals.css`.

Problem offer pages (added 2026-12-15): each homepage "Start with the problem you have" card opens its own page, rendered by `components/marketing/problem-offer.tsx` through the shared route factory in `lib/problem-offer-route.tsx` (static params, metadata, Service + BreadcrumbList JSON-LD). Game: `/game-development-outsourcing/finish-unfinished-unity-game`, `/game-monetization-ads-in-app-purchases`, `/publish-game-google-play-app-store`, `/game-development-from-idea`, `/game-art-animation-vfx`. Startup: `/startup-app-development/mvp-development`, `/dedicated-product-team`. Each opens with a free, pain-specific first step back within 24 hours (Rescue Plan, Revenue Leak Report, Store-Readiness Check, Game Plan, Art Brief and Quote, Product Scope Sprint, Release Plan), then the published price, then $30/hour for ongoing work. Bonuses on every offer: 14 days of free fixes, and Firebase analytics + crash reporting (not on art). Guarantee: the existing milestone fix. CTAs go to `/estimator?service=…&offer=<key>`; the form then names that offer in its heading, pre-selects the lane, and adds an "Offer" line to the lead email. All 7 are in the sitemap.

Google Ads conversion tracking (moved to the review form 2026-12-16): `<GoogleAdsTag />` loads on the 7 offer pages and on /estimator, and the review form reports a conversion once the server accepts a request (`GOOGLE_ADS.reviewRequestLabel` in `config/analytics.ts`, reusing the "D1 Retention - Website Lead Form" action). Consent-gated like PostHog; the privacy page and cookie banner both mention ad measurement, so keep them in step.

Email delivery (estimator + contact forms) is wired to Resend. The verified sending domain is the `contact.regalsystemstech.com` **subdomain**, not the root domain, so `RESEND_FROM_EMAIL` must be an `@contact.regalsystemstech.com` address, not `@regalsystemstech.com` — Resend rejects sends otherwise. Credentials live in `.env.local` (gitignored via the repo's `.env*` rule); `.env.example` documents the three vars (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_EMAIL_TO`) without real values. Adding Payload is the next major step — see the Tech Stack row above for the SQLite-for-now decision.

Dev server: `npm run dev` — confirmed running and rendering correctly at `http://localhost:3000` (Turbopack, Next.js 16.3.1). `npm run build` confirmed statically prerendering `/`, `/game-development-outsourcing`, `/startup-app-development`, `/case-studies`, all 6 `/case-studies/[slug]` pages, `/privacy`, all 7 offer pages and `/estimator` (/contact was removed 2026-12-15; /pricing, /puzzle, /ai-course, /d1-fix and /d1-audit on 2026-12-16). The estimator and the since-removed contact form were verified end-to-end (real browser via Playwright against a local Chrome install — the bundled Playwright Chromium isn't supported on this macOS version — real form fills, real submits, real Resend delivery, all five billing-type confirmation messages checked); that verification was ad hoc during development, not a committed test suite.

## Coding conventions

- Server components by default; `'use client'` only for real interactivity (estimator form, mobile nav).
- Every route exports `generateMetadata`; JSON-LD comes from shared builders in `lib/seo/`, never hand-rolled per page.
- `altText` is a required field on the `Media` collection schema itself — not a rule developers have to remember.
- Internal links stay inside their own lane's cluster (game ↔ game, startup ↔ startup); cross-lane links only from the homepage and footer.
- Tailwind theme tokens implement the real brand palette (navy `#2F3A65` + regal gold, see Project Overview) and the light/dark structure established in the Homepage design artifact — not the placeholder teal used in the earlier research artifacts, which predates the brand assets and is superseded.
- Conventional commits; `main` protected, feature branches per page or collection.
- **Never use an em dash (`—`) in website content** — headings, body copy, CMS-authored text, meta descriptions, anything a visitor reads. Rewrite with a period, comma, colon, or parentheses instead. This applies to copy that ships on the site; it doesn't apply to this file or other internal docs.

Full conventions, including the SEO enforcement rules and git workflow, are in [`.claude/rules/coding-conventions.md`](.claude/rules/coding-conventions.md). SEO-specific build constraints (keyword architecture, schema-by-page-type table) are in [`.claude/rules/seo.md`](.claude/rules/seo.md).

## Common commands

| Task | Command | Status |
|---|---|---|
| Dev server | `npm run dev` | Works — serves `/`, `/game-development-outsourcing`, `/startup-app-development`, `/case-studies`, `/case-studies/[slug]`, the offer pages, `/privacy` and `/estimator` at `localhost:3000` (`/contact` redirects to `/estimator`) |
| Production build | `npm run build` | Works — compiles and prerenders all of the above as static content |
| Start production server | `npm start` | Not yet verified |
| Lint | `npm run lint` | Works (`eslint-config-next`); fixed a `react-hooks/set-state-in-effect` error in `hero-eyebrow.tsx` |
| Run tests (review form flow) | `npx playwright test` | Not set up — no test files or Playwright config committed yet; both flows were manually verified end-to-end via an ad hoc Playwright script during development |
| Dev server + `/admin` | `npm run dev` | Once Payload is installed, `/admin` will be served from the same command — no separate CMS process |
| Deploy | push to `main` → Vercel auto-deploys | Live — Vercel project imported from `masad26/Regal-Systems-Website`, domain `regalsystemstech.com` registered/managed at Hostinger with DNS pointed at Vercel (apex `A` record, `www` `CNAME`), SSL auto-provisioned, site confirmed running in production |

Update the "Status" column as each item actually gets exercised — don't let it drift back to aspirational.

## Where to find more context

| Topic | Location |
|---|---|
| Business goal, competitive findings, value proposition, service categories, sitemap | [`.claude/rules/content-strategy.md`](.claude/rules/content-strategy.md) |
| SEO requirements (keyword architecture, schema, build constraints) | [`.claude/rules/seo.md`](.claude/rules/seo.md) |
| Folder structure, collections schema, data access pattern | [`.claude/rules/architecture.md`](.claude/rules/architecture.md) |
| Full coding conventions | [`.claude/rules/coding-conventions.md`](.claude/rules/coding-conventions.md) |
| SEO skill (keyword clustering, technical SEO, schema reference) | [`.claude/skills/seo-optimizer/SKILL.md`](.claude/skills/seo-optimizer/SKILL.md) |
| Frontend design skill (aesthetic direction, avoiding generic AI UI) | [`.claude/skills/frontend-design/SKILL.md`](.claude/skills/frontend-design/SKILL.md) |
| Brand identity — logo files, color, font | `brand-assets/logo/`, `brand-assets/LOGO ANATOMY.pdf`, `brand-assets/LOGO COLOUR & FONT (1).pdf` |
| Raw competitive research (9 studios, full detail) | `research/outsourcing-field-scan.pdf` |
| Published discovery-phase artifacts | [Competitive Scan](https://claude.ai/code/artifact/398859cd-0496-400c-a4f5-074ab2030278) · [SEO Strategy](https://claude.ai/code/artifact/abf098d6-997a-47ff-b4f9-b4c899c393a0) · [Site Blueprint](https://claude.ai/code/artifact/e6bde193-c14d-4d79-8aef-784b886a3641) · [Build Plan](https://claude.ai/code/artifact/0e99fcf9-5ba0-4e64-a661-650585173891) · [Homepage design](https://claude.ai/code/artifact/78138751-78b3-4e08-afae-d4db4ce6aa19) |
