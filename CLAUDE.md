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
app/(marketing)/            # public routes — home, both lane pillars, pricing, case studies, blog, estimator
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
  globals.css                             # brand tokens (light + prefers-color-scheme dark) as Tailwind v4 @theme
  icon.png                                # favicon, from brand-assets/logo
  (marketing)/
    page.tsx                              # homepage — assembles the components/marketing/* sections below, own generateMetadata + Organization/BreadcrumbList JSON-LD
    game-development-outsourcing/
      page.tsx                            # game lane page — own generateMetadata + Service/Organization JSON-LD
    startup-app-development/
      page.tsx                            # startup lane page — own generateMetadata + Service/Organization JSON-LD; a named 4-step process section stands in for stats/case studies (no real startup case-study data yet)
    case-studies/
      page.tsx                            # index — lists all content/case-studies.ts entries as cards
      scary-neighbor-10-stops-to-2/page.tsx # media-heavy audit case study with its own layout; copy in content/scary-neighbor.ts, media in
                                          # public/case-studies/scary-neighbor/. Featured on the index and, as audit-case-study.tsx, on /d1-audit
      [slug]/page.tsx                     # detail page — generateStaticParams + dynamicParams=false (404s unknown slugs), Article JSON-LD
    pricing/
      page.tsx                            # real pricing by service line (tiered/hourly/flat/custom/free), from content/pricing.ts — Organization + FAQPage JSON-LD
    estimator/
      page.tsx, actions.ts                # "Free project review" request (since 2026-12-15; URL kept as /estimator so existing links work). Visitor describes where the
                                          # project is stuck, plus an optional build/repo/store link; promise is a written fix plan + fixed quote within 24 hours, NDA on request.
                                          # 'use server' action via useActionState emails it through lib/email/resend.ts; confirmation branches on the service's billing type
    contact/
      page.tsx, actions.ts                # general contact form, same Resend delivery path
    privacy/
      page.tsx                            # privacy policy: forms (Resend), PostHog analytics + recordings, cookie/storage table, processors, rights.
                                          # Must stay in step with what the site actually collects; bump LAST_UPDATED when it changes.
                                          # Linked from the consent banner and all three footers (site, d1, puzzle).
    d1-audit/
      page.tsx, actions.ts                # $500 standalone audit landing page (not in nav). Visitor-facing name is "Day One Fix List" (renamed 2026-12-07 from "D1 Retention Diagnosis"; avoid "audit" and "diagnosis" in visitor copy); "audit" stays only in the URL and code. Offer settings in config/d1-audit.ts
                                          # (founding price, Calendly link, 30-day fix credit), copy in content/d1-audit.ts, sections in
                                          # components/marketing/audit-*. The fix gets one short "After the report" section (price credited
                                          # within 30 days of the report); it is sold on the findings call, not on this page. /d1-fix (the $1,500 bundle) is left untouched alongside it.
components/
  marketing/       # site-header, hero (+ hero-eyebrow client component), pillars-strip,
                   # lanes-section, pricing-preview, cta-band, site-footer, case-study-card
                   # (shared by the case-studies index, home-case-studies, and
                   # game-dev-case-studies), home-case-studies (top 2 on the homepage),
                   # game-dev-hero, game-dev-stats, game-dev-services, game-dev-engagement,
                   # game-dev-case-studies (all game-lane case studies),
                   # startup-hero, startup-process, startup-services, startup-engagement,
                   # estimator-form, contact-form (both 'use client', honeypot + useActionState),
                   # pricing-tier-group, pricing-service-card, pricing-faq
  ui/              # button.tsx
content/
  case-studies.ts  # interim hardcoded case study data (4 real, game-lane, from case_study/Case Studies.pdf)
                   # — field shape matches the future Payload CaseStudies collection 1:1 so swapping
                   # in a real local-API fetch later is mechanical
  services.ts      # estimator's service-line list — value/label/lane/billing type (hourly/tiered/flat/custom/free)/priceNote; real pricing supplied by the user
  pricing.ts       # full /pricing page data — tiers, flat/hourly rates, FAQ copy for the FAQPage schema
proxy.ts                   # Next 16 "proxy" (formerly middleware): sets the rs_cr consent-region cookie
instrumentation-client.ts  # PostHog init (opted out by default where consent is required) + global [data-event] click tracking + first-touch attribution (localStorage rs_first_touch)
config/
  analytics.ts     # PostHog public token, enable flag
lib/
  analytics/       # lead-context.ts (client: hidden form fields with first-touch source + session replay URL),
                   # lead-context-lines.ts (server: turns them into "Source / Landing / Referrer / Replay" lines in the lead email)
  seo/             # constants.ts (SITE_URL/SITE_NAME, regalsystemstech.com), json-ld.tsx (<script> renderer),
                   # organization.ts, breadcrumb.ts, service.ts, article.ts, web-application.ts, faq.ts — schema builders per seo.md's table
  email/
    resend.ts      # sendLeadEmail() — Resend client; FROM/TO resolved from RESEND_FROM_EMAIL/CONTACT_EMAIL_TO env vars with safe fallbacks
public/brand/      # logo-navy.png, logo-white.png, mark-navy.png — copied from brand-assets/logo
```

Not yet built: the `(payload)` route group, Payload itself (no `collections/`, no `/admin`), and the `/blog`, `/blog/[slug]`, and `/about` routes. `/game-development-outsourcing`'s stats (since 2018, 40+ Upwork projects, 3,000+ hours, $300K+ revenue, Top Rated Upwork status, 2 Play Store accounts managed), Unity-first engine positioning, and its 4 linked case studies are real business facts/content supplied directly by the user, not placeholders. All 4 case studies are currently `lane: "game"` — the startup lane still has none, so its case-study proof stays placeholder until real data arrives.

Pricing is real, not placeholder: $30/hour for Co-Development & Production Support, QA, and Dedicated Product Team; tiered fixed-fee for Full-Cycle Game Development ($5k/$10k/$20k) and MVP Development ($8k/$15k/$30k+); a flat $1,000 for Porting (conditional on a bug-free, performance-ready build, otherwise QA's hourly rate applies first); free for the Product Scope Sprint (24-hour turnaround report, no charge); custom-quoted for Art/Animation/VFX and AI Feature Integration. See `content/pricing.ts` and `content/services.ts`.

Analytics on `/d1-audit` (live since December 2026): any element with `data-event="..."` becomes a PostHog event of that name. The page also sends `audit_section_viewed` (per section, via `components/analytics/section-view-tracker.tsx`), `audit_calculator_used`, `audit_form_started` (first character typed or option picked; until 2026-12-08 it fired on focus, so older counts run higher), `audit_form_error` (now also fired for client-side email errors; the form is `noValidate`, email plus two checkboxes "game is live" / "paying for installs", since 2026-12-15), and `audit_request_submitted` (after server success, plus `identify` by email). Audit lead emails include the visitor's first-touch source and a session replay link. Session replay (inputs masked) and heatmaps are on. The PostHog dashboard "D1 Audit landing page" holds the visit-to-request funnel, interest signals, and section-reach insights. Other pages get pageviews and `data-event` clicks only; the estimator/contact forms don't send lead context yet.

Google Ads conversion tracking on `/d1-audit`: `components/analytics/google-ads-tag.tsx` loads Google's tag (only where consent allows), and `audit-form.tsx` reports a conversion after a successful request. The conversion ID and label are in `GOOGLE_ADS` in `config/analytics.ts`; emptying either turns the tag off and closes the CSP to Google's hosts. No remarketing.

Email delivery (estimator + contact forms) is wired to Resend. The verified sending domain is the `contact.regalsystemstech.com` **subdomain**, not the root domain, so `RESEND_FROM_EMAIL` must be an `@contact.regalsystemstech.com` address, not `@regalsystemstech.com` — Resend rejects sends otherwise. Credentials live in `.env.local` (gitignored via the repo's `.env*` rule); `.env.example` documents the three vars (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_EMAIL_TO`) without real values. Adding Payload is the next major step — see the Tech Stack row above for the SQLite-for-now decision.

Dev server: `npm run dev` — confirmed running and rendering correctly at `http://localhost:3000` (Turbopack, Next.js 16.3.1). `npm run build` confirmed statically prerendering `/`, `/game-development-outsourcing`, `/startup-app-development`, `/case-studies`, all 4 `/case-studies/[slug]` pages, `/pricing`, `/estimator`, and `/contact`. The estimator and contact forms were verified end-to-end (real browser via Playwright against a local Chrome install — the bundled Playwright Chromium isn't supported on this macOS version — real form fills, real submits, real Resend delivery, all five billing-type confirmation messages checked); that verification was ad hoc during development, not a committed test suite.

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
| Dev server | `npm run dev` | Works — serves `/`, `/game-development-outsourcing`, `/startup-app-development`, `/case-studies`, `/case-studies/[slug]`, `/pricing`, `/estimator`, and `/contact` at `localhost:3000` |
| Production build | `npm run build` | Works — compiles and prerenders all of the above as static content |
| Start production server | `npm start` | Not yet verified |
| Lint | `npm run lint` | Works (`eslint-config-next`); fixed a `react-hooks/set-state-in-effect` error in `hero-eyebrow.tsx` |
| Run tests (estimator + contact flows) | `npx playwright test` | Not set up — no test files or Playwright config committed yet; both flows were manually verified end-to-end via an ad hoc Playwright script during development |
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
