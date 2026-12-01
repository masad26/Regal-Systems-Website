import { Button } from "@/components/ui/button";
import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { deliverables } from "@/content/d1-audit";
import { auditOffer, capacityLine, usd } from "@/config/d1-audit";

export function AuditOffer() {
  const price = usd(auditOffer.price);

  return (
    <section aria-labelledby="offer" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading id="offer" eyebrow="The offer" title="What you get and what it costs" />

        <div className="grid gap-5 md:grid-cols-[1.25fr_1fr]">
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
            <p className="mb-6 font-mono text-xs font-semibold tracking-[0.06em] text-gold-text uppercase">
              {capacityLine()}
            </p>
            <Button href="#fit" arrow event="audit_offer_cta" className="w-full justify-center sm:w-auto">
              Request your audit
            </Button>
          </div>

          <div className="flex flex-col rounded-md border-2 border-brand bg-surface p-6 shadow-sm sm:p-8 dark:border-gold">
            <span
              aria-hidden="true"
              className="mb-4 flex size-10 items-center justify-center rounded-full bg-brand text-lg text-brand-ink dark:bg-gold dark:text-gold-ink"
            >
              ✓
            </span>
            <h3 className="mb-3 text-xl font-bold tracking-tight">
              Happy with the audit, or your money back.
            </h3>
            <p className="mb-6 leading-relaxed text-text-muted">
              If you&rsquo;re not happy with the audit we deliver, tell us and
              you get your full {price} back. No questions asked.
            </p>
            <p className="border-t border-border pt-5 text-sm leading-relaxed text-text-muted">
              We don&rsquo;t promise a specific retention number: that also
              depends on your ads, audience and market. We promise a thorough
              audit, honest evidence, and a clear answer on what to fix first.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
