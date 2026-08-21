import { Button } from "@/components/ui/button";
import { COURSE_PRICE, TOTAL_SEATS, SEATS_PER_BATCH } from "@/content/ai-course";

export function AiCourseHero() {
  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-2xl px-7 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-brand-ink uppercase">
          4-Week Course
        </span>
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Learn AI and Claude Code, hands-on, in 4 weeks
        </h1>
        <p className="mb-8 text-text-muted text-pretty">
          A practice-based course, not a lecture series. You&rsquo;ll learn the
          basics of AI, set up Claude, use Claude Code to build skills and
          automate real work, then build and deploy a real website you can
          actually sell.
        </p>
        <div className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-sm">
          <span className="font-bold text-gold-ink dark:text-gold">
            {COURSE_PRICE}
          </span>
          <span className="text-text-muted">
            Only {TOTAL_SEATS} seats, {SEATS_PER_BATCH} students per batch
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Button href="#apply" arrow>
            Apply for a seat
          </Button>
          <Button href="#batches" variant="ghost">
            See batch times
          </Button>
        </div>
      </div>
    </section>
  );
}
