import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";

export function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <article className="flex flex-col rounded-md border border-border bg-surface p-7 transition-transform duration-250 hover:-translate-y-1 hover:shadow-xl">
      <span className="mb-4 inline-block w-fit rounded-full bg-brand px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-brand-ink uppercase">
        {cs.serviceLine}
      </span>

      <h3 className="mb-4 text-xl font-bold tracking-tight">{cs.title}</h3>

      <div className="mb-5 flex flex-wrap gap-5.5">
        {[
          { label: "Timeframe", value: cs.timeframe },
          { label: "Team size", value: cs.teamSize },
          { label: "Platform", value: cs.platformEngine },
        ].map((stat) => (
          <div key={stat.label} className="text-[0.8rem] text-text-muted">
            {stat.label}
            <b className="mt-0.5 block font-mono text-[0.95rem] text-text">
              {stat.value}
            </b>
          </div>
        ))}
      </div>

      <p className="mb-6 line-clamp-3 text-[0.86rem] leading-relaxed text-text-muted italic">
        &ldquo;{cs.quote}&rdquo;
      </p>

      <Link
        href={`/case-studies/${cs.slug}`}
        className="group mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
      >
        Read the case study
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </article>
  );
}
