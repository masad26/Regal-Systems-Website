import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { CaseStudyCard } from "@/components/marketing/case-study-card";

const featured = caseStudies.slice(0, 2);

export function HomeCaseStudies() {
  return (
    <section id="case-studies" className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Proven in numbers
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Case studies carry a metric, not just a logo
          </h2>
          <p className="text-text-muted text-pretty">
            Real launches with real clients, currently drawn from our game
            development work. Startup case studies publish here as those
            engagements complete.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((cs) => (
            <CaseStudyCard key={cs.slug} cs={cs} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
          >
            View all case studies
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
