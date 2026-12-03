import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { deliverables } from "@/content/d1-audit";
import { auditOffer, foundingPriceLine, usd } from "@/config/d1-audit";

export function AuditOffer() {
  const price = usd(auditOffer.price);

  return (
    <section aria-labelledby="offer" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-7">
        <D1SectionHeading
          id="offer"
          eyebrow="What you get"
          title="Your dashboard shows where players drop. The audit shows why."
        />

        <div className="rounded-md border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-6">
            <h3 className="text-xl font-bold tracking-tight">D1 Retention Audit</h3>
            <p className="font-mono text-4xl font-bold text-brand dark:text-gold">{price}</p>
          </div>
          <ul className="mb-7 flex flex-col gap-3.5">
            {deliverables.map((d) => (
              <li key={d} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-ink dark:bg-gold dark:text-gold-ink"
                >
                  ✓
                </span>
                {d}
              </li>
            ))}
          </ul>
          <p className="border-t border-border pt-5 leading-relaxed text-text-muted">
            A developer with 9+ years in Unity leads the audit. It costs{" "}
            {foundingPriceLine() ?? price}.
          </p>
          {auditOffer.sampleReportUrl && (
            <p className="mt-3 leading-relaxed text-text-muted">
              See the{" "}
              <a
                href={auditOffer.sampleReportUrl}
                download
                data-event="audit_sample_report_download"
                className="font-semibold text-brand underline underline-offset-4 dark:text-gold"
              >
                sample report on a top-grossing puzzle game
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
