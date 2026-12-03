import { Button } from "@/components/ui/button";
import { auditOffer, usd } from "@/config/d1-audit";

export function AuditGuarantee() {
  return (
    <section aria-labelledby="guarantee" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-7">
        <div className="rounded-md border-2 border-brand bg-surface p-6 text-center shadow-sm sm:p-10 dark:border-gold">
          <h2 id="guarantee" className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Happy with the audit, or your money back.
          </h2>
          <p className="mb-5 text-lg leading-relaxed text-pretty">
            If you&rsquo;re not happy with the audit we deliver, tell us and
            you get your full {usd(auditOffer.price)} back. No questions asked.
          </p>
          <p className="mb-8 leading-relaxed text-text-muted text-pretty">
            We don&rsquo;t promise a specific retention number: that also
            depends on your ads, audience and market. We promise a thorough
            audit, honest evidence, and a clear answer on what to fix first.
          </p>
          <Button href="#fit" arrow event="audit_guarantee_cta" className="justify-center">
            Request your audit
          </Button>
        </div>
      </div>
    </section>
  );
}
