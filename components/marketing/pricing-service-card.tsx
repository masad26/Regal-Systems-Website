import type { PricingEntry } from "@/content/pricing";
import { Button } from "@/components/ui/button";

type SimpleEntry = Extract<PricingEntry, { kind: "hourly" | "flat" | "custom" | "free" }>;

function priceLabel(entry: SimpleEntry) {
  switch (entry.kind) {
    case "hourly":
      return entry.rate;
    case "flat":
      return entry.price;
    case "free":
      return "Free";
    case "custom":
      return "Custom quote";
  }
}

export function PricingServiceCard({ entry }: { entry: SimpleEntry }) {
  return (
    <div
      id={entry.slug}
      className="scroll-mt-28 rounded-md border border-border bg-surface p-7"
    >
      <h3 className="mb-1.5 text-xl font-bold tracking-tight">{entry.title}</h3>
      <p className="mb-4 text-[0.9rem] leading-relaxed text-text-muted">
        {entry.description}
      </p>

      <p className="mb-1 font-mono text-2xl font-bold text-gold-ink dark:text-gold">
        {priceLabel(entry)}
      </p>

      {entry.kind === "flat" && (
        <p className="text-xs text-text-faint">{entry.condition}</p>
      )}
      {entry.kind === "free" && (
        <p className="text-xs text-text-faint">
          Report back within {entry.turnaround}
        </p>
      )}
      {entry.kind === "custom" && (
        <>
          <p className="mb-4 text-xs text-text-faint">
            Follow-up estimate within 24 hours
          </p>
          <Button href={`/estimator?service=${entry.slug}`} variant="ghost" arrow>
            Get a quote
          </Button>
        </>
      )}
    </div>
  );
}
