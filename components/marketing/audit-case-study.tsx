import Link from "next/link";
import { ScaryNeighborVideo } from "@/components/marketing/scary-neighbor-video";
import { SCARY_NEIGHBOR_HREF } from "@/content/scary-neighbor";

export function AuditCaseStudy() {
  return (
    <section aria-labelledby="case-study" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-7 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-14">
        <div>
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Case study: Scary Neighbor
          </p>
          <h2 id="case-study" className="mb-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            The same story, with 2 stops instead of 10
          </h2>
          <p className="mb-5 text-lg leading-relaxed text-text-muted text-pretty">
            The game had over 500,000 downloads on Google Play. Only about 2%
            of players were still there on day seven.
          </p>
          <p className="mb-7 text-lg leading-relaxed text-text-muted text-pretty">
            We played it through, kept the story, and cut the stops between levels
            from 10 to 2.
          </p>
          <Link
            href={SCARY_NEIGHBOR_HREF}
            data-event="audit_case_study_click"
            className="font-semibold text-brand underline underline-offset-4 dark:text-gold"
          >
            Read the case study
          </Link>
        </div>
        <ScaryNeighborVideo />
      </div>
    </section>
  );
}
