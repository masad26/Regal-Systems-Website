import { proofStats } from "@/content/d1-audit";
import { auditOffer } from "@/config/d1-audit";

export function AuditProofStrip() {
  return (
    <section aria-label="Track record" className="border-b border-border py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded border border-border bg-border md:grid-cols-4">
          {proofStats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-surface p-5 sm:p-6">
              <dt className="text-[0.8rem] leading-relaxed text-text-muted">{s.label}</dt>
              <dd className="mb-1.5 font-mono text-xl font-bold text-brand sm:text-2xl dark:text-gold">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        {auditOffer.upworkUrl && (
          <p className="mt-5 text-center text-sm text-text-muted">
            <a
              href={auditOffer.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-event="audit_upwork_click"
              className="font-semibold text-brand underline underline-offset-4 dark:text-gold"
            >
              See our Upwork agency profile and reviews
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            <span aria-hidden="true">↗</span>
          </p>
        )}
      </div>
    </section>
  );
}
