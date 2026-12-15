import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { CtaBand } from "@/components/marketing/cta-band";
import { CaseStudyCard } from "@/components/marketing/case-study-card";
import { ScaryNeighborCard } from "@/components/marketing/scary-neighbor-card";
import { getCaseStudiesByLane } from "@/content/case-studies";

export function generateMetadata(): Metadata {
  return {
    title: "Case Studies",
    description:
      "Case studies from real contracts: game rescues, launches, live-ops and startup takeovers. Each one shows where the project started and what changed.",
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
              Case studies
            </p>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Where each project was, and what changed
            </h1>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-text-muted text-pretty">
              Every case study comes from a real contract, with the result on
              record. Client names stay private until they agree to be named.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-6xl px-7">
            <ScaryNeighborCard />
            {([
              ["game", "Games"],
              ["startup", "Apps and startups"],
            ] as const).map(([lane, label]) => (
              <div key={lane} className="mt-14">
                <h2 className="mb-5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
                  {label}
                </h2>
                <div className="grid gap-5 md:grid-cols-2">
                  {getCaseStudiesByLane(lane).map((cs) => (
                    <CaseStudyCard key={cs.slug} cs={cs} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
