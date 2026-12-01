import { Button } from "@/components/ui/button";
import { auditOffer, capacityLine, usd } from "@/config/d1-audit";

export function AuditHero() {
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
          For hybrid-casual and puzzle studios with a live game
        </p>

        <h1 className="mb-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl">
          The D1 Retention Audit
        </h1>

        <p className="mx-auto mb-5 max-w-2xl text-xl leading-snug font-semibold text-brand text-balance sm:text-2xl dark:text-gold">
          Find out why players leave your game on day one, in one week.
        </p>

        <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-text-muted text-pretty">
          We check your game against the 8 most common day-one leaks, benchmark
          it against the top 5 games in your subgenre, and hand you a ranked
          fix list backed by evidence. No access to your code needed.
        </p>

        <p className="mx-auto mb-9 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/40 bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold-text text-balance">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-gold" />
          {usd(auditOffer.price)} · Money back if you&rsquo;re not happy · {capacityLine()}
        </p>

        <div className="flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
          <Button href="#fit" arrow event="audit_hero_cta" className="justify-center">
            Request your audit
          </Button>
          {auditOffer.sampleReportUrl && (
            <a
              href={auditOffer.sampleReportUrl}
              download
              data-event="audit_sample_report_download"
              className="inline-flex items-center justify-center gap-2 rounded-[3px] border border-border bg-transparent px-7 py-3.5 text-base font-semibold whitespace-nowrap text-text transition-all duration-200 hover:-translate-y-px hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span aria-hidden="true">↓</span>
              Download a sample report (PDF)
            </a>
          )}
        </div>
        {auditOffer.sampleReportUrl && (
          <p className="mt-4 text-sm text-text-muted">
            See exactly what an audit report looks like, run on a top-grossing puzzle game.
          </p>
        )}
      </div>
    </section>
  );
}
