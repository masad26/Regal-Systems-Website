# Coding Conventions

## Components & data

- Server components by default; add `'use client'` only where real interactivity lives — the estimator form and the mobile nav are the two expected cases on this site.
- Pages fetch through Payload's local API (see `architecture.md`), never the REST/GraphQL endpoints.
- Every collection gets a required `slug` field, generated from the title but editable — it's the page URL, so it's content, not an implementation detail.

## SEO — enforced, not optional

Full detail in `seo.md`. The non-negotiables:

- Every route exports `generateMetadata`.
- JSON-LD comes from shared builders in `lib/seo/`, one per schema type — never hand-rolled per page.
- `altText` is required on the `Media` collection schema itself.
- Internal links stay inside their own lane's cluster (game ↔ game, startup ↔ startup); cross-lane links only from the homepage and footer.

## Styling

- Color, type, and spacing live as Tailwind theme tokens, not inline values.
- **Brand palette is fixed by `brand-assets/` — do not invent one.** Primary: navy `#2F3A65` (light-mode ink and the "game dev" lane color). Accent: a muted regal gold (`#A9812E` light / `#DCB56C` dark), used for CTAs and as the "startup" lane color. **Primary buttons** use their own tokens (decided 2026-12-15): `--gold-cta` `#B8861C` on light surfaces (same hue as the brand gold, more saturated, so the fill reads as gold rather than brown; 5.01:1 label contrast) and the `gold-bright` button variant, `#DCB56C`, on navy surfaces (5.68:1 against navy). The brand `--gold` hex stays unchanged for tags, accents and text. Typeface: Poppins (closest Google Fonts match to the brand's specified Metropolis) for all display/body text; JetBrains Mono for eyebrow labels, pricing figures, and other "coding" accents, echoing the tagline and the code-arrow symbol built into the logo's R.
- The logo lockup lives in `brand-assets/logo/` — use the navy variant on light surfaces and the white variant on dark/navy surfaces (see the homepage design's header/footer swap for the pattern). Never redraw or recolor the mark.
- Both color themes are real requirements: light default, dark via `prefers-color-scheme`, override via a `data-theme` attribute.
- Note: earlier discovery-phase research artifacts (competitor scan, SEO strategy, blueprint, build plan) used an invented teal placeholder palette, written before brand assets existed. Ignore that palette for the actual build — it's superseded by the brand identity above.

## Content & copy

- **No em dashes (`—`) anywhere a visitor reads them**: headings, body copy, CTAs, CMS-authored fields (case studies, blog posts, testimonials), meta descriptions. Use a period, comma, colon, or parentheses instead. Applies to hardcoded copy in components and to content entered through the Payload admin alike — don't rely on editors to know the rule, catch it in review.
- This constraint is about site content specifically; it doesn't extend to code comments, commit messages, or docs like this file.

## Git & review

- Conventional commits (`feat:`, `fix:`, `content:` for collection/schema changes).
- `main` protected; feature branches per page or collection.
- Playwright covers the conversion-critical paths only — the free review form (/estimator) submission, the one lead form since the contact page was removed on 2026-12-15 — not full page-by-page UI coverage, which would be high-maintenance against normal marketing-content churn.
