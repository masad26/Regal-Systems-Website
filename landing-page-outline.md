# Landing Page — Development Brief (v1)

Positioning, flagship game showcase, contact/lead form. No case studies section in v1 — no signed client/publisher win yet on this track to feature; revisit once there's a real result.

---

## 1. Brand & Visual System — must match regalsystemstech.com

This page is a **sibling of the existing site**, not a new brand:
- **Palette**: navy/white, matching the current site.
- **Tone**: direct, confident, jargon-free, short declarative sentences. Model: the existing site's hero line, "The price. The proof. Before the call." — concrete claims, not generic marketing language.
- **Typography**: reuse the existing site's heading/body type system rather than introducing a new one.
- **Nav precedent**: the main site's nav is Game Dev / Startups / Case Studies / Pricing, reflecting its dual-lane service model. This page is single-page/single-scroll — nav here is anchor links only — but should match the main nav's visual treatment (header styling, logo placement, sticky-on-scroll if the main site does that).

## 2. Page Structure (single page, anchor-nav)

### Header / Nav
- Logo/wordmark (same as main site).
- Anchor-link nav: Home / Game / Contact.
- Sticky header on scroll, matching main site behavior if applicable.

### Section A — Hero / Positioning
- Headline + subhead positioning Regal as a **mobile-puzzle specialist**, not a generalist indie shop.
- Must read credibly to all three audiences at once — a studio CEO (co-dev capability), a publisher (traction), a kids/edu studio (craft) — one headline, not forked per audience.
- Primary CTA button → anchors down to Contact section. Match the main site's CTA button styling.
- Reference: Voodoo's publishing page leads with scale metrics ("8B downloads, #1 publisher since 2018") — Regal doesn't have that yet, so lead with positioning/craft language instead of unearned numbers. Revisit once KPI data exists.

### Section B — Flagship Game Showcase
- Screenshots/gameplay video/GIF of the flagship puzzle title — **asset not yet available**; design the slot to accept image or video.
- Craft/proof framing: what makes the mechanics distinctive.
- **KPI stat line placeholder** (installs/retention) — leave the slot now, populate once tracking produces numbers. Style like Voodoo's headline metrics: bold number + short label.

### Section C — Contact / Lead Form
- Fields: name, email, message.
- **Dropdown — "I'm reaching out about..."** (required):
  - Service/co-dev work
  - Publishing my studio's puzzle title
  - Kids/educational puzzle project
  - Other
- Mirrors the lead-qualification dropdown on Starloop Studios' match-3 services page — this routes/tailors follow-up per track, consistent with the tailored conversion-trigger DMs later in the campaign (Day 39-40).

### Footer
- LinkedIn / Upwork / Freelancer profile links.
- Basic company info, matching main site's footer style.

---

## 3. Technical Requirements (Developer)

- **Structure**: single static page, anchor-nav only — no routing/multi-page framework needed for v1.
- **Responsive**: mobile-first. Distribution is entirely via LinkedIn/Upwork/Freelancer profile links — expect heavy mobile traffic. Must be fully responsive, not just "works on mobile."
- **Form handling**: working backend (see Open Item above); validate required fields (name, email, message, dropdown) before submit.
- **Social preview tags (Open Graph/Twitter Card)**: set proper OG title/description/image — this page's entire distribution is via shared links.
- **OPEN ITEM — confirm before dev starts**: hosting placement — new subpath on regalsystemstech.com (e.g. `/puzzle`) vs. separate domain/subdomain. Affects SEO and whether styling is shared directly from the main site or rebuilt to match.
- **Stack**: match the main site's stack where reasonably possible, to ease shared styling/maintenance.

---

## 4. Reference Pages

- [Regal Systems — current site](https://www.regalsystemstech.com/) — visual/tone baseline to match.
- [Starloop Studios — Match-3 Game Development](https://starloopstudios.com/services/match-3-game-development/) — closest direct competitor (match-3/puzzle co-dev-for-hire). Use for the lead-qualification dropdown pattern only — **do not** copy its density (14 sections, 28 client logos, 6 testimonials); that's built for an established 13-year studio, not where Regal is yet on this track.
- [Voodoo — Publishing](https://voodoo.io/publishing) — closest analog for the publisher-facing pitch. Use for lean structure and metrics-led stat presentation (once real KPIs exist) — **do not** copy its scale-dependent hero claims.

**Calibration**: lean like Voodoo's page structurally, not dense like Starloop's. Regal has neither an established track record nor billion-download scale on this track yet — the page should read confident and specific (matching the main site's tone) without overclaiming.

---

## 5. Assumptions / Open Items to Confirm Before Kickoff
1. Exact brand hex codes / type system — pull from live site inspector, not guessed.
2. Form submission backend/routing — where leads land (email, sheet, CRM).
3. Hosting placement — subpath of main site.
4. Main site's current tech stack — to decide whether to share components/styling directly or rebuild to match visually.

---

## Open flag
Hero/positioning needs to work for all three tracks without forking into separate headlines. If that turns out not to hold, flag it before full review rather than after.
