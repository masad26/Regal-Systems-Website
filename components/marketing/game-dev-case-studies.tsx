import Link from "next/link";
import { getCaseStudiesByLane } from "@/content/case-studies";
import { CaseStudyCard } from "@/components/marketing/case-study-card";

// Lane case studies, used by both lane pages. The heading changes per lane;
// the cards only ever show that lane's case studies (links stay in-cluster).
const copy = {
  game: {
    heading: "Real Unity contracts, and what changed",
    body: "Every case study below comes from a real contract, with the result on record. Not a logo wall, a before and after.",
  },
  startup: {
    heading: "Products we took over and finished",
    body: "Two real contracts where the original developers had gone. Where each product started, what we did and what happened next.",
  },
};

export function GameDevCaseStudies({ lane = "game" }: { lane?: "game" | "startup" }) {
  const cases = getCaseStudiesByLane(lane);
  const c = copy[lane];

  return (
    <section id="case-studies" className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Proven in numbers
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {c.heading}
          </h2>
          <p className="text-text-muted text-pretty">{c.body}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {cases.map((cs) => (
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
