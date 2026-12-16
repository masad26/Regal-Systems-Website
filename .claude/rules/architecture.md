# Architecture

One Next.js application with two halves sharing a database: public route segments that render content, and Payload collections that hold it. Full stack rationale and alternatives considered live in the discovery-phase **Build Plan** artifact — this file covers the concrete structure to build against.

## Content flow

Admin publishes in `/admin` → a Payload `afterChange` hook calls Next's `revalidatePath` for the affected route → the next visit re-renders server-side with fresh data. No rebuild, no redeploy. This is the mechanism that makes "admin adds a case study, it appears on the frontend" work.

## Folder structure

```
app/
  (marketing)/
    page.tsx                       // home
    game-development-outsourcing/page.tsx
    startup-app-development/page.tsx
    // pricing/ was removed 2026-12-16 (prices live on the homepage and offer pages)
    case-studies/[slug]/page.tsx
    blog/[slug]/page.tsx
    estimator/page.tsx             // 'use client' form, server action submit
    about/page.tsx
    // contact/ was removed 2026-12-15: /contact redirects to /estimator, calls book through Calendly
  (payload)/
    admin/[[...segments]]/page.tsx // Payload admin UI mount point
  api/[...]                        // Payload's REST/GraphQL endpoints
collections/
  CaseStudies.ts
  BlogPosts.ts
  Testimonials.ts
  PricingBands.ts
  Media.ts
components/
  marketing/                       // server components: ServiceCard, PillarHero, ProofStrip
  ui/                               // shared primitives: Button, Badge, Card
lib/
  seo/                              // generateMetadata helpers, JSON-LD builders per schema type
```

## Collections

| Collection | Key fields | Feeds |
|---|---|---|
| `CaseStudies` | title, lane (game/startup), metric, timeframe, teamSize, quote, clientLogo, body, slug | `/case-studies`, `/case-studies/[slug]`, lane pillar pages |
| `BlogPosts` | title, slug, author, publishedDate, body, seoDescription | `/blog`, `/blog/[slug]` |
| `Testimonials` | quote, name, title, company, lane, logo | Home, both lane pillar pages |
| `PricingBands` | serviceLine, priceLabel, rangeLow, rangeHigh, description | Homepage pricing cards, offer pages (`/pricing` was removed 2026-12-16) |
| `Media` | file, altText (required), caption | All of the above |

## Data access

Pages fetch through Payload's **local API** (in-process, no HTTP round-trip), not its REST/GraphQL endpoints — those exist for the admin UI and any future external consumers only.
