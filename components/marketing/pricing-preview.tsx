import Link from "next/link";
import { pricingEntries, type PricingEntry } from "@/content/pricing";

// Homepage pricing signal: real starting prices, read from content/pricing.ts.
// Game work first, the startup MVP last. Deliberately no link to /pricing:
// the owner took that page out of the site's navigation on 2026-12-15.

function entry<K extends PricingEntry["kind"]>(slug: string, kind: K) {
  const e = pricingEntries.find((p) => p.slug === slug);
  if (!e || e.kind !== kind) throw new Error(`Pricing entry "${slug}" missing or not ${kind}`);
  return e as Extract<PricingEntry, { kind: K }>;
}

const coDev = entry("co-development", "hourly");
const porting = entry("porting", "flat");
const fullCycle = entry("full-cycle", "tiered");
const mvp = entry("mvp-development", "tiered");

const [rateValue, rateUnit] = coDev.rate.split("/");

/** "Prototype in 4 weeks. Soft Launch, $10,000, in 8 weeks." from the first two tiers. */
function tierLine(tiers: { name: string; price: string; timeframe: string }[]) {
  const name = (n: string) => n.replace(/^The /, "");
  const [a, b] = tiers;
  return `${name(a.name)} in ${a.timeframe.toLowerCase()}. ${name(b.name)}, ${b.price}, in ${b.timeframe.toLowerCase()}.`;
}

const cards = [
  {
    key: "fix",
    lane: "game" as const,
    service: "Fix and finish your game",
    price: rateValue,
    unit: `per ${rateUnit}`,
    detail: "Bugs, unfinished features, ads and in-app purchases. Billed for the hours worked.",
    note: "QA testing at the same rate",
  },
  {
    key: "porting",
    lane: "game" as const,
    service: "Port and launch",
    price: porting.price,
    unit: "flat",
    detail: "Android and iOS builds plus Google Play and App Store submission.",
    note: "For a bug-free, performance-ready build",
  },
  {
    key: "full-build",
    lane: "game" as const,
    service: "Build a game with us",
    price: fullCycle.tiers[0].price,
    unit: "starting at",
    detail: tierLine(fullCycle.tiers),
    note: `Up to ${fullCycle.tiers[fullCycle.tiers.length - 1].price} for a publisher pitch`,
  },
  {
    key: "mvp",
    lane: "startup" as const,
    service: "Startup MVP",
    price: mvp.tiers[0].price,
    unit: "starting at",
    detail: tierLine(mvp.tiers),
    note: "Free scope report first",
  },
];

export function PricingPreview() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-y border-border bg-surface-sunken py-24"
    >
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Prices on the page, <span className="hl">not behind a call</span>
          </h2>
          <p className="text-text-muted text-pretty">
            Here is where each kind of work starts. For a stuck game, the exact
            number comes with your free review, in writing, before any work
            starts.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <li
              key={c.key}
              className="reveal group flex flex-col rounded-md border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--gold)_55%,transparent)]"
            >
              <p
                className={`mb-4 inline-flex w-fit rounded-full px-2.5 py-1 font-mono text-[0.66rem] font-semibold tracking-[0.08em] uppercase ${
                  c.lane === "game" ? "bg-brand text-brand-ink" : "bg-gold text-gold-ink"
                }`}
              >
                {c.lane === "game" ? "Games" : "Startups"}
              </p>
              <h3 className="mb-3 text-[1.02rem] font-bold tracking-tight">{c.service}</h3>
              <p className="mb-4 flex items-baseline gap-2">
                {c.unit === "starting at" && (
                  <span className="text-[0.75rem] text-text-muted">from</span>
                )}
                <span className="font-mono text-3xl font-bold text-brand transition-colors duration-300 group-hover:text-gold-text dark:text-gold">
                  {c.price}
                </span>
                {c.unit !== "starting at" && (
                  <span className="text-[0.8rem] text-text-muted">{c.unit}</span>
                )}
              </p>
              <p className="mb-5 text-[0.86rem] leading-relaxed text-text-muted">{c.detail}</p>
              <p className="mt-auto border-t border-border pt-3.5 text-[0.76rem] text-text-faint">
                {c.note}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-md border border-gold/50 bg-gold-soft px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-[0.92rem] text-pretty">
            <span className="font-mono font-bold text-gold-text">Free:</span>{" "}
            <span className="font-semibold">project review.</span>{" "}
            <span className="text-text-muted">
              A written fix plan and a fixed quote within 24 hours. NDA on request.
            </span>
          </p>
          <Link
            href="/estimator"
            data-event="home_pricing_review_click"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gold-text"
          >
            Get your review
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <p className="mt-8 text-center text-[0.8rem] text-text-muted">
          Art, animation, VFX and AI features are quoted per project.
        </p>
      </div>
    </section>
  );
}
