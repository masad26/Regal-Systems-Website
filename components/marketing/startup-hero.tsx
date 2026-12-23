import { WinterScene } from "@/components/marketing/winter";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { bookCallHref } from "@/config/contact";
import { ProblemIcon } from "@/components/marketing/problem-icon";
import { getOfferByKey, offerHref, offerReviewHref } from "@/content/problem-offers";

// Startup lane hero. Same navy look as the homepage and game lane heroes, with
// the two startup problems as short links so a founder finds theirs in the
// first screen. The H1 keeps the lane's search phrase ("MVP development").

const problems = [
  { key: "first-version", label: "I need a first version" },
  { key: "more-hands", label: "My product is live, I need more hands" },
].flatMap((p) => {
  const offer = getOfferByKey(p.key);
  return offer ? [{ ...p, href: offerHref(offer), reviewHref: offerReviewHref(offer) }] : [];
});

export function StartupHero() {
  const scopeHref = problems[0]?.reviewHref ?? "/estimator";

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      <WinterScene lights snow ground="var(--bg)" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_20%,black_30%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-48 left-1/2 -z-10 h-[620px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(ellipse, color-mix(in srgb, var(--gold-bright) 24%, transparent), transparent 68%)" }}
      />

      <div className="mx-auto max-w-3xl px-7 py-20 text-center sm:py-24">
        <p className="mb-6 font-mono text-xs font-semibold tracking-[0.14em] text-gold-bright uppercase animate-rise [animation-delay:100ms]">
          Startup app and product development
        </p>

        <h1 className="mb-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-[3.4rem] animate-rise [animation-delay:250ms]">
          MVP development for startups.{" "}
          <em className="not-italic text-gold-bright">
            A stated price and a real deadline.
          </em>
        </h1>

        <p className="mx-auto mb-7 max-w-xl text-lg leading-relaxed text-white/75 text-pretty animate-rise [animation-delay:400ms]">
          See the scope and the price in writing before you commit to a build.
          After launch, the same team can stay on for your next releases.
        </p>

        <div className="mb-9 animate-rise [animation-delay:480ms]">
          <p
            id="startup-problems-label"
            className="mb-3 font-mono text-[0.72rem] font-semibold tracking-[0.12em] text-white/60 uppercase"
          >
            Where are you now?
          </p>
          <ul aria-labelledby="startup-problems-label" className="flex flex-wrap justify-center gap-2">
            {problems.map((p) => (
              <li key={p.key}>
                <Link
                  href={p.href}
                  data-event={`startup_hero_problem_${p.key}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] py-2 pr-3.5 pl-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-px hover:border-gold-bright hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-gold-bright">
                    <ProblemIcon name={p.key} className="h-3.5 w-3.5" />
                  </span>
                  {p.label}
                  <span aria-hidden="true" className="text-xs text-gold-bright transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3.5 animate-rise [animation-delay:600ms]">
          <Button href={scopeHref} variant="gold-bright" arrow event="startup_hero_review_click">
            Get a free scope report
          </Button>
          <Button href={bookCallHref} variant="ghost-navy" event="startup_hero_call_click">
            Book a call
          </Button>
        </div>

        <p className="mx-auto mt-5 max-w-md text-sm text-white/60 text-pretty animate-rise [animation-delay:720ms]">
          Tell us what you want to build. Within 24 hours you get a written
          scope and a fixed price. No sales call needed.
        </p>
      </div>
    </section>
  );
}
