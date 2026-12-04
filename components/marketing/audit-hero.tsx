import { Button } from "@/components/ui/button";
import { auditOffer, foundingPriceLine, usd } from "@/config/d1-audit";

export function AuditHero() {
  const foundingPrice = foundingPriceLine();

  return (
    <section className="relative overflow-hidden border-b border-border py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_30%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--brand) 12%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--brand) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-7">
        <p className="mb-5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase text-balance">
          D1 Retention Diagnosis: a 7-day game audit
        </p>

        <h1 className="mb-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl">
          In 7 days, we&rsquo;ll show you why players quit your game on day one
          and what to fix first.
        </h1>

        <p className="mx-auto mb-9 max-w-xl text-lg leading-relaxed text-text-muted text-pretty">
          Stop paying for{" "}
          <a
            href="#cost"
            data-event="audit_hero_calculator_click"
            className="font-semibold text-brand underline underline-offset-4 dark:text-gold"
          >
            installs that don&rsquo;t stay
          </a>
          . {usd(auditOffer.price)}. Not happy with the findings or our work?
          Get your money back, no questions asked.
        </p>

        <div className="flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
          <Button href="#fit" arrow event="audit_hero_cta" className="justify-center">
            Find out why players leave
          </Button>
          {auditOffer.sampleReportUrl && (
            <a
              href={auditOffer.sampleReportUrl}
              download
              data-event="audit_sample_report_download"
              className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-border bg-transparent px-7 py-3.5 text-base font-semibold whitespace-nowrap text-text transition-all duration-200 hover:-translate-y-px hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span aria-hidden="true">↓</span>
              Download the sample report
            </a>
          )}
        </div>
        {foundingPrice && (
          <p className="mt-5 text-sm font-semibold text-gold-text">
            Founding price: {foundingPrice}.
          </p>
        )}
      </div>
    </section>
  );
}
