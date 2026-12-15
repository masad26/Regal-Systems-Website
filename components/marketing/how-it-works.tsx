import { Button } from "@/components/ui/button";

// Homepage "How it works": a named four-step process, so hiring us feels
// predictable. Each promise here must match what the estimator page and
// /pricing already commit to (24-hour fix plan, fixed quote, NDA on request).

const steps = [
  {
    num: "01",
    name: "Review",
    title: "Tell us where it's stuck",
    body: "Send a short description and a link to your build, repo or store page. We sign an NDA first if you want one.",
    tag: "Free",
  },
  {
    num: "02",
    name: "Quote",
    title: "Get a fix plan and one price",
    body: "A written plan: what's wrong, what we'd do and a fixed quote. No sales call needed.",
    tag: "Within 24 hours",
  },
  {
    num: "03",
    name: "Build",
    title: "We work in milestones you can check",
    body: "Milestones are agreed before work starts. You test a build at each one, and the price only changes if you change the scope.",
    tag: "No surprise invoices",
  },
  {
    num: "04",
    name: "Ship",
    title: "We launch it and hand it over",
    body: "We submit to Google Play and the App Store, switch on ads and in-app purchases, and hand over the project.",
    tag: "You own the code",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate overflow-hidden bg-navy-deep py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(ellipse, color-mix(in srgb, var(--gold-bright) 22%, transparent), transparent 70%)" }}
      />
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-bright uppercase">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Review, quote, build, <span className="text-gold-bright">ship</span>
          </h2>
          <p className="text-white/70 text-pretty">
            Four steps, and you know the price before step three. If the plan
            isn&apos;t right for you, stop after step two. It costs nothing.
          </p>
        </div>

        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line behind the step numbers on wide screens. */}
          <span
            aria-hidden="true"
            className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-gold-bright/10 via-gold-bright/60 to-gold-bright/10 lg:block"
          />
          {steps.map((s) => (
            <li key={s.num} className="reveal group relative flex flex-col">
              <span
                aria-hidden="true"
                className="relative z-10 mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-bright bg-navy-deep font-mono text-sm font-bold text-gold-bright shadow-[0_0_24px_-4px_color-mix(in_srgb,var(--gold-bright)_70%,transparent)] transition-transform duration-300 group-hover:scale-110"
              >
                {s.num}
              </span>
              <div className="flex flex-1 flex-col rounded-md border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-gold-bright/40 group-hover:bg-white/[0.07]">
                <p className="mb-1.5 font-mono text-[0.72rem] font-semibold tracking-[0.1em] text-gold-bright uppercase">
                  <span className="sr-only">Step {s.num}: </span>
                  {s.name}
                </p>
                <h3 className="mb-2.5 text-lg leading-snug font-bold tracking-tight text-balance">
                  {s.title}
                </h3>
                <p className="mb-5 text-[0.88rem] leading-relaxed text-white/70">
                  {s.body}
                </p>
                <p className="mt-auto inline-flex self-start rounded-full bg-gold-bright/15 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-gold-bright">
                  {s.tag}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center gap-3 text-center">
          <Button href="/estimator" variant="gold-bright" arrow event="home_how_it_works_review_click">
            Start step one: free project review
          </Button>
          <p className="text-sm text-white/60">
            Takes a few minutes. Plan and quote back within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}
