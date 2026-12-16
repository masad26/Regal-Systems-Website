# Content & Positioning Strategy

Source of truth: `research/outsourcing-field-scan.pdf` — a competitive scan of 9 outsourcing studios, reviewed August 2026, split across the site's two audiences.

**Game dev outsourcing (indie / mid-size lane):** Brave Zebra, Kevuru Games, Pingle Studio, Starloop Studios
**Startup app/product dev (founder / early-stage lane):** Altar.io, Designli, Talentica Software, MobiDev, Asper Brothers

## Findings that should inform the build

1. **Pricing is almost universally hidden.** 7 of 9 show no figures at all — "request a quote" is the default. MobiDev is a partial exception (hourly ranges buried in its FAQ). Asper Brothers is the standout: it leads the homepage hero with a flat "$10,000 all-in MVP" price and a "4–6 weeks" guarantee, treating pricing transparency as the core value proposition rather than a footnote.
2. **Proof splits into two tiers, and the top tier is rare.** Most competitors stop at an attributed quote plus a client logo. Only MobiDev and Asper Brothers consistently attach hard metrics to case studies (retention %, YoY growth, weeks-to-launch, resulting user/community scale). Talentica is the only one investing in video testimonials.
3. **Positioning splits by audience.** Game studios sell through title/logo recognition and volume stats (shipped titles, "300+ games"). App studios sell through a named process that makes an intangible service feel structured (Altar's 15-day Product Scope sprint, Designli's founder-stage segmentation, Talentica's lifecycle framing, Asper's 4-step framework). A site serving both audiences needs both moves, not one applied to both.
4. **CTAs converge on a single path.** "Book a call" / "Schedule a call" / "Request a quote" dominates across all 9 — no competitor offers a lower-commitment first step (fit quiz, instant estimator, self-serve pricing calculator).

## Value proposition

**Site-wide thesis:** "Most studios in this space ask you to trust them on faith — a call, a quote, a logo wall. We show you the proof first, and a fixed quote before any work starts."

**Homepage lead (decided 2026-12-15):** the homepage leads with the game lane, because about 80% of past agency work is Unity/game-tech: "Your game is stuck or nearly done. We ship it and get it earning." The main CTA is a **free project review** (written fix plan + fixed quote within 24 hours, NDA on request), not an instant price: rescue and finishing work can't be quoted honestly before someone looks at the project. Published rates (e.g. $30/hour) on the homepage pricing cards and offer pages stay as price signals (`/pricing` was removed 2026-12-16).

- **Fixed quote first** — published rates where the work is predictable; for everything else, a fixed quote in writing after a free review, never an open-ended "request a quote."
- **Proven in numbers** — every case study carries a metric, not just a client name and logo.
- **Built for your world** — two real engagement models, not one generic service list stretched across both audiences.
- **Start lighter** — a free project review (24-hour written fix plan) before a sales call.

**Game dev lane:** "Plug in where you need us — a co-dev sprint, an art pass, a full build — without losing your team's fingerprints on the game."
**Startup lane:** "A scoped MVP, a stated price, a real deadline — see the number before you ever book a call."

## Service categories

**Game Development Outsourcing**
1. Co-Development & Production Support — slots into an existing team's pipeline for a sprint or feature, not a full handoff. No competitor sells this as its own bookable line.
2. Full-Cycle Game Development — concept-to-release, Unity/Unreal/Godot. Table stakes for the lane.
3. Art, Animation & VFX — sellable standalone, not bundled only into full builds.
4. Porting & QA — cross-platform porting + certification. Pingle's strongest line, underserved as its own page across the field.

**Startup App / Product Development**
1. MVP Development — flagship offer, stated price band + timeline, modeled on Asper Brothers' hero-priced approach.
2. Product Scope Sprint — free: send requirements, get a detailed report back within 24 hours; doubles as the low-commitment first CTA step the field is missing. Modeled on Altar.io's 15-day Product Scope.
3. Dedicated Product Team — post-MVP scaling/iteration, so the relationship doesn't end at launch.
4. AI Feature Integration — bolt-on AI features for an existing product, scoped narrower than MobiDev's broad AI push.

## Strategic openings

- A stated price band or "starting at" figure is rare enough in this field to work as a differentiator.
- Pair each service line with one metric-backed case study rather than a logo + quote.
- Plan for two positioning modes on one foundation: recognizable-work proof for game-dev clients, legible named process for startup founders.
- A lighter first-step CTA (estimator, fit quiz) ahead of "book a call" is unclaimed territory across all 9 competitors.

## Site structure

Full sitemap and page-by-page content checklist (what's ready to draft vs. blocked on real pricing/case-study data) live in the discovery-phase **Site Blueprint** artifact. Top-level structure:

`/` · `/game-development-outsourcing` · `/startup-app-development` · `/case-studies` + `/case-studies/[slug]` · `/estimator` · `/about` (`/contact` was removed 2026-12-15 and redirects to `/estimator`; `/pricing` was removed 2026-12-16)
