import { Button } from "@/components/ui/button";
import { homeFaq } from "@/content/home-faq";

// Homepage objection handling. Uses native <details> so it works without
// client JavaScript; the same items are emitted as FAQPage JSON-LD in page.tsx.

export function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-y border-border bg-surface-sunken py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-7 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Before you ask
          </p>
          <h2
            id="faq-heading"
            className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            The questions everyone asks <span className="hl">before hiring us</span>
          </h2>
          <p className="mb-7 text-text-muted text-pretty">
            Timelines, who owns the code, how we keep in touch and what happens
            if something isn&apos;t right. Anything else, ask us in your review
            request.
          </p>
          <div className="flex flex-col items-start gap-3">
            <Button href="/estimator" arrow event="home_faq_review_click">
              Get a free project review
            </Button>
          </div>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-surface">
          {homeFaq.map((f, i) => (
            <details key={f.question} className="group" open={i === 0}>
              <summary
                data-event="home_faq_open"
                className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[0.98rem] font-semibold transition-colors hover:bg-brand-soft/40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold [&::-webkit-details-marker]:hidden"
              >
                {f.question}
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border font-mono text-sm text-gold-text transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 text-[0.9rem] leading-relaxed text-text-muted text-pretty">
                {f.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
