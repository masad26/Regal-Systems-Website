import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { auditOffer, usd } from "@/config/d1-audit";

export function AuditAfter() {
  return (
    <section aria-labelledby="after-audit" className="pt-16 pb-4 sm:pt-24 sm:pb-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-7">
        <D1SectionHeading
          id="after-audit"
          eyebrow="After the report"
          title="Want us to fix what we find?"
          intro={`Your ${usd(auditOffer.price)} is credited if you start within ${auditOffer.creditDays} days of getting the report. Prefer your own team? The report is yours to keep.`}
        />
      </div>
    </section>
  );
}
