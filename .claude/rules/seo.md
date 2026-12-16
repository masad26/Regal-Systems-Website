# SEO Rules

Generated with the `.claude/skills/seo-optimizer/SKILL.md` skill (installed via `npx claude-code-templates@latest --skill business-marketing/seo-optimizer`), applied against the findings in `content-strategy.md`. These are constraints on how pages get built, not just copywriting advice — treat them as requirements when implementing routes.

## Keyword architecture

The two audiences get separate pillar pages, not one blended service page — mirrors the "game studios sell logos, app studios sell process" split:

- `/game-development-outsourcing` — engine-specific and co-development terms (e.g. "unity game development outsourcing company," "indie game co-development studio," "hire game porting studio")
- `/startup-app-development` — MVP/cost/process terms (e.g. "MVP development agency for startups," "startup app development cost," "product scope sprint for startups")

## Content gaps to build into the site

1. **A real, structured pricing page.** (Superseded 2026-12-16: the owner removed `/pricing`; prices now live on the homepage and offer pages.) 7 of 9 competitors hide pricing entirely, and the two exceptions (MobiDev, Asper Brothers) don't structure it for search. `/pricing` must ship with `FAQPage` schema, targeting cost queries ("app development cost startup," "mvp development cost breakdown") the whole field currently cedes to third-party directories.
2. **Case studies as standalone, metric-titled pages.** Each case study is its own indexable page (never a modal or PDF), titled around the outcome — `"[Service] Case Study: [Metric] in [Timeframe]"` — not the client name. `Article` schema, metric in the meta description.
3. **A self-serve cost estimator.** `/estimator` fills the missing low-commitment CTA and doubles as a link-worthy asset targeting "app development cost calculator"-style queries. `WebApplication` schema.

## Keyword targets (Keyword Planner, US+UK+CA+AU, checked 2026-12-16)

Pain-worded searches ("finish my unity game", "fix unity game bugs", "take over app development") have almost no volume. Keep pain language in the copy; put the searched phrase at the front of the page title and H1.

| Page | Main phrase (monthly searches) |
|---|---|
| `/game-development-outsourcing` | game development company (1,300), unity game development company (140), outsource game development (140) |
| `.../finish-unfinished-unity-game` | hire unity developer / unity developer for hire (170 each) |
| `.../game-monetization-ads-in-app-purchases` | game monetization (260), mobile game monetization (90) |
| `.../publish-game-google-play-app-store` | game porting services (50); "how to publish a game on google play" variants (~600 combined) suit a guide article |
| `.../game-development-from-idea` | game development services / studio (390 each) |
| `.../game-art-animation-vfx` | game art outsourcing (110, plus studio and companies variants) |
| `/startup-app-development` + `/mvp-development` | mvp development (880), mvp development companies (480), mvp development services (390), mvp development cost (210, +600% YoY), mvp development for startups (210) |

## Schema by page type

| Page | Schema | Why |
|---|---|---|
| `/case-studies/*` | Article (+ reviewRating if scored) | Carries the quantified outcome into rich results |
| `/game-development-outsourcing` | Service + Organization | Keeps the game-dev lane independently indexable |
| `/startup-app-development` | Service + Organization | Keeps the startup lane independently indexable |
| `/game-development-outsourcing/[problem]`, `/startup-app-development/[problem]` | Service + Organization + BreadcrumbList | One offer page per homepage problem ("My game is stuck" etc.), from `content/problem-offers.ts`; the lane stays in the URL and each page links only to its own lane's case studies |
| `/estimator` | WebApplication | Signals a tool, not a landing page |
| Homepage | Organization + BreadcrumbList + FAQPage | Breadcrumb should reflect the two-lane structure; FAQPage (added 2026-12-15) comes from the same `content/home-faq.ts` items the visible FAQ renders, so they can't drift apart |

Implementation: JSON-LD comes from shared builders in `lib/seo/`, one per schema type in the table above — never hand-rolled per page. Every route exports `generateMetadata`; no page ships without a title and description, including CMS-driven ones (pull from the content's own SEO fields with a fallback).

## Build-time constraints

- Lane goes in the URL path (`/game-development-outsourcing/`, `/startup-app-development/`), not just the nav, so each can rank independently.
- Internal links from each pillar stay within its own cluster — cross-linking the two lanes dilutes the audience-specific relevance both need. Cross-lane links only from the homepage and footer.
- Portfolio pages are media-heavy (screenshots, trailers) — compressed, lazy-loaded assets are the biggest Core Web Vitals risk on this site. Route all images through Next/Image; never ship an unoptimized upload straight from Payload's media store.
- `altText` is a required field on the `Media` collection itself (enforced at the schema level, not left to developer memory).
