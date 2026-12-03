import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { CtaBand } from "@/components/marketing/cta-band";
import { CaseStudyCard } from "@/components/marketing/case-study-card";
import { ScaryNeighborCard } from "@/components/marketing/scary-neighbor-card";
import { caseStudies } from "@/content/case-studies";

export function generateMetadata(): Metadata {
  return {
    title: "Case Studies",
    description:
      "Metric-titled Unity case studies from Regal Systems: real platform launches, real client quotes, no logo-only proof.",
    alternates: { canonical: "/case-studies" },
  };
}

export default function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border py-20 text-center sm:py-24">
          <div className="mx-auto max-w-2xl px-7">
            <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
              Proven in numbers
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Case studies carry a metric, not just a logo
            </h1>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-text-muted text-pretty">
              Every project below is titled by its outcome, with the details
              to back it up.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-6xl px-7">
            <ScaryNeighborCard />
            <div className="grid gap-5 md:grid-cols-2">
              {caseStudies.map((cs) => (
                <CaseStudyCard key={cs.slug} cs={cs} />
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
