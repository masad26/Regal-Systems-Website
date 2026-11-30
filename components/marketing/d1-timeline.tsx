import { timeline } from "@/content/d1-fix";
import { D1SectionHeading } from "@/components/marketing/d1-section-heading";

export function D1Timeline() {
  return (
    <section aria-labelledby="timeline" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-7">
        <D1SectionHeading
          id="timeline"
          eyebrow="In less time"
          title="From kickoff to a measured result in 6 weeks"
          intro="Hiring a retention specialist, or freeing up your own team for this, usually takes months."
        />

        {/* Vertical on mobile, horizontal from lg up. */}
        <ol className="relative grid gap-0 lg:grid-cols-5 lg:gap-4">
          {timeline.map((row, i) => (
            <li key={row.week} className="relative flex gap-5 pb-8 last:pb-0 lg:flex-col lg:gap-0 lg:pb-0">
              {/* Connector line */}
              {i < timeline.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-12 bottom-0 left-6 w-px bg-border lg:top-6 lg:right-[-1rem] lg:bottom-auto lg:left-12 lg:h-px lg:w-auto"
                />
              )}
              <div className="relative z-10 flex size-12 shrink-0 flex-col items-center justify-center rounded-full border-2 border-brand bg-surface text-center lg:mb-5">
                <span className="sr-only">Week </span>
                <span className="font-mono text-[0.7rem] leading-tight font-bold text-brand dark:text-gold">
                  {row.week.replace(" to ", "-")}
                </span>
              </div>
              <div className="flex-1 rounded-md border border-border bg-surface p-5 shadow-sm">
                <p className="mb-1 font-mono text-xs font-semibold tracking-[0.08em] text-gold-text uppercase" aria-hidden="true">
                  Week {row.week}
                </p>
                <h3 className="mb-3 font-semibold leading-snug">{row.happens}</h3>
                <p className="border-t border-border pt-3 text-sm leading-relaxed text-text-muted">
                  <span className="block font-mono text-[0.7rem] font-semibold tracking-[0.08em] text-text-faint uppercase">
                    What you have at the end
                  </span>
                  {row.result}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-text-muted text-pretty">
          What makes it fast: reusable Unity modules (daily rewards, ad rules,
          game-feel toolkit, analytics events) mean we don&rsquo;t build common
          systems from scratch, and a ready benchmark library of top puzzle
          games means the audit starts with comparisons already made.
        </p>
      </div>
    </section>
  );
}
