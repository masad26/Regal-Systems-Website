import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { access, auditWeek } from "@/content/d1-audit";

export function AuditAccess() {
  return (
    <section aria-labelledby="access" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading
          id="access"
          eyebrow="How it works"
          title="One week, and your code stays yours"
          intro="The audit needs very little from you, and nothing that touches your code or your live game."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-md border border-brand/40 border-t-4 border-t-brand bg-surface p-6 shadow-sm sm:p-8 dark:border-gold/40 dark:border-t-gold">
            <h3 className="mb-5 text-lg font-bold tracking-tight">What we need from you</h3>
            <ul className="flex flex-col gap-4">
              {access.map((a) => (
                <li key={a.lead} className="flex gap-3 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-brand-ink dark:bg-gold dark:text-gold-ink"
                  >
                    ✓
                  </span>
                  <span>
                    <strong className="font-semibold">{a.lead}</strong>{" "}
                    <span className="text-text-muted">{a.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-border border-t-4 border-t-gold bg-surface p-6 shadow-sm sm:p-8">
            <h3 className="mb-5 text-lg font-bold tracking-tight">Your audit week</h3>
            <ol className="relative flex flex-col gap-6 border-l-2 border-border pl-6">
              {auditWeek.map((step) => (
                <li key={step.when} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-gold bg-bg"
                  />
                  <p className="mb-1 font-mono text-xs font-semibold tracking-[0.08em] text-gold-text uppercase">
                    {step.when}
                  </p>
                  <p className="leading-relaxed">{step.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
