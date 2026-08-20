import type { PricingEntry } from "@/content/pricing";

export function PricingTierGroup({
  entry,
}: {
  entry: Extract<PricingEntry, { kind: "tiered" }>;
}) {
  return (
    <div
      id={entry.slug}
      className="scroll-mt-28 rounded-md border border-border bg-surface p-7"
    >
      <h3 className="mb-1.5 text-xl font-bold tracking-tight">{entry.title}</h3>
      <p className="mb-6 text-[0.9rem] leading-relaxed text-text-muted">
        {entry.description}
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {entry.tiers.map((tier) => (
          <div
            key={tier.name}
            className="rounded-md border border-border bg-surface-sunken p-5"
          >
            <p className="mb-1 text-sm font-semibold text-text-muted">
              {tier.name}
            </p>
            <p className="mb-0.5 font-mono text-2xl font-bold text-gold-ink dark:text-gold">
              {tier.price}
            </p>
            <p className="mb-4 text-xs text-text-faint">{tier.timeframe}</p>
            <ul className="flex flex-col gap-2">
              {tier.features.map((f) => (
                <li
                  key={f}
                  className="flex items-baseline gap-2 text-[0.83rem] text-text"
                >
                  <span className="font-mono text-[0.7em] text-gold-ink dark:text-gold">
                    ➤
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
