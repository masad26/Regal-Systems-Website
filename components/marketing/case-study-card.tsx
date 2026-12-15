import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";

export function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <article className="group relative flex flex-col rounded-md border border-border bg-surface p-7 transition-transform duration-250 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-full px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] uppercase ${
            cs.lane === "game" ? "bg-brand text-brand-ink" : "bg-gold text-gold-ink"
          }`}
        >
          {cs.serviceLine}
        </span>
        <span className="text-[0.8rem] font-semibold text-text-muted">{cs.client}</span>
      </div>

      <p className="mb-1 font-mono text-3xl font-bold text-brand dark:text-gold">{cs.metric}</p>
      <p className="mb-5 text-sm text-text-muted">{cs.metricLabel}</p>

      <h3 className="mb-5 text-lg leading-snug font-bold tracking-tight text-balance">
        {cs.cardTitle}
      </h3>

      <p className="mb-6 text-[0.8rem] text-text-muted">
        {cs.timeframe} · {cs.platform}
      </p>

      <Link
        href={`/case-studies/${cs.slug}`}
        data-event="case_study_card_click"
        className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0 dark:text-gold"
      >
        Read the case study
        <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
      </Link>
    </article>
  );
}
