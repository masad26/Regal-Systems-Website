import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { auditFaqs } from "@/content/d1-audit";

export function AuditFaq() {
  return (
    <section aria-labelledby="faq" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-7">
        <D1SectionHeading id="faq" title="Common questions" />
        <dl className="flex flex-col gap-4">
          {auditFaqs.map((f) => (
            <div key={f.question} className="rounded-md border border-border bg-surface p-6 shadow-sm">
              <dt className="mb-2 font-semibold">{f.question}</dt>
              <dd className="leading-relaxed text-text-muted">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
