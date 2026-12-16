import Link from "next/link";
import { getServiceLine } from "@/content/services";
import { ProblemIcon } from "@/components/marketing/problem-icon";
import { getOfferByKey, offerHref } from "@/content/problem-offers";

// Homepage services, grouped by the problem the visitor has rather than by
// our service names. Prices come from content/services.ts so they never drift
// from /pricing. Each card opens that problem's offer page
// (content/problem-offers.ts), and names its free first step.

const price = (value: string) => getServiceLine(value)?.priceNote ?? "";

type Problem = {
  key: string;
  problem: string;
  answer: string;
  service: string;
  price: string;
};

type Group = {
  key: "game" | "startup";
  label: string;
  href: string;
  linkLabel: string;
  problems: Problem[];
};

const groups: Group[] = [
  {
    key: "game",
    label: "Making a game",
    href: "/game-development-outsourcing",
    linkLabel: "How we work on games",
    problems: [
      {
        key: "stuck",
        problem: "My game is stuck or half-finished.",
        answer:
          "We take over the Unity project, fix what's broken and finish the features that are left. You keep the code and the credit.",
        service: "Co-Development & Production Support",
        price: price("co-development"),
      },
      {
        key: "not-earning",
        problem: "It's finished, but it isn't earning.",
        answer:
          "We add ads and in-app purchases, and fix the spots where new players quit before they ever pay.",
        service: "Co-Development & Production Support",
        price: price("co-development"),
      },
      {
        key: "not-in-stores",
        problem: "It's ready, but it isn't in the stores yet.",
        answer:
          "We port the build to Android and iOS, test it, and get it through Google Play and App Store review.",
        service: "Porting & QA",
        price: `${price("porting")} port, QA ${price("qa")}`,
      },
      {
        key: "no-team",
        problem: "I have a game idea, but no team.",
        answer:
          "We build it with you from concept to release, at a fixed price agreed before any work starts.",
        service: "Full-Cycle Game Development",
        price: price("full-cycle"),
      },
      {
        key: "art",
        problem: "I need art, animation or effects.",
        answer:
          "Characters, environments, animation and VFX, booked on their own without a full build.",
        service: "Art, Animation & VFX",
        price: price("art-animation-vfx"),
      },
    ],
  },
  {
    key: "startup",
    label: "Building an app or startup",
    href: "/startup-app-development",
    linkLabel: "How we work with startups",
    problems: [
      {
        key: "first-version",
        problem: "I have a startup idea and need a first version.",
        answer:
          "A scoped MVP with a stated price and a real deadline. Start with a free scope report, back within 24 hours.",
        service: "MVP Development",
        price: price("mvp-development"),
      },
      {
        key: "more-hands",
        problem: "My product is live and needs more hands.",
        answer:
          "A dedicated team for your next releases, plus AI features added to the product you already have.",
        service: "Dedicated Product Team & AI Features",
        price: price("dedicated-product-team"),
      },
    ],
  },
];

const laneStyles = {
  game: {
    tag: "bg-brand text-brand-ink",
    bar: "before:bg-brand",
    icon: "bg-brand-soft text-brand",
    link: "text-brand dark:text-brand",
  },
  startup: {
    tag: "bg-gold text-gold-ink",
    bar: "before:bg-gold",
    icon: "bg-gold-soft text-gold-text",
    link: "text-gold-text",
  },
};

// With `lane`, only that lane's group renders (the lane pages), without the
// link back to the lane page itself. `source` prefixes the analytics events.
export function ServicesByProblem({
  lane,
  source = "home",
}: {
  lane?: Group["key"];
  source?: string;
}) {
  const shown = lane ? groups.filter((g) => g.key === lane) : groups;
  return (
    <section id="services" aria-labelledby="services-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Find your situation
          </p>
          <h2
            id="services-heading"
            className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Start with the <span className="hl">problem</span> you have
          </h2>
          <p className="text-text-muted text-pretty">
            Pick the line that sounds like you. Each one opens a step-by-step
            plan, and every plan starts with something free.
          </p>
        </div>

        <div className="flex flex-col gap-14">
          {shown.map((group) => {
            const style = laneStyles[group.key];
            return (
              <div key={group.key}>
                {!lane && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3
                    className={`rounded-full px-3 py-1 font-mono text-[0.7rem] font-semibold tracking-[0.08em] uppercase ${style.tag}`}
                  >
                    {group.label}
                  </h3>
                  <Link
                    href={group.href}
                    className={`group inline-flex items-center gap-1.5 text-sm font-semibold ${style.link}`}
                  >
                    {group.linkLabel}
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
                )}

                <ul
                  className={`grid gap-4 md:grid-cols-2 ${group.key === "game" ? "lg:grid-cols-3" : ""}`}
                >
                  {group.problems.map((p) => {
                    const offer = getOfferByKey(p.key);
                    return (
                    <li key={p.key} className="reveal">
                      <Link
                        href={offer ? offerHref(offer) : group.href}
                        data-event={`${source}_problem_${p.key}`}
                        className={`group relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface p-7 pl-8 transition-all duration-200 before:absolute before:inset-y-0 before:left-0 before:w-1 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--gold)_55%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${style.bar}`}
                      >
                        <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${style.icon}`}>
                          <ProblemIcon name={p.key} className="h-6 w-6" />
                        </span>
                        <p className="mb-3 text-lg leading-snug font-bold tracking-tight text-balance">
                          “{p.problem}”
                        </p>
                        <p className="mb-6 text-[0.9rem] leading-relaxed text-text-muted">
                          {p.answer}
                        </p>
                        <div className="mt-auto flex flex-col gap-1 border-t border-border pt-4">
                          <span className="text-[0.8rem] font-semibold">{p.service}</span>
                          <span className="font-mono text-[0.8rem] text-gold-text">{p.price}</span>
                        </div>
                        {offer && (
                          <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${style.link}`}>
                            Start with a {offer.entry.name.replace(/^Free /, "free ")}
                            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                              →
                            </span>
                          </span>
                        )}
                      </Link>
                    </li>
                    );
                  })}
                  {group.key === "game" && (
                    <li className="reveal">
                      <Link
                        href="/estimator"
                        data-event={`${source}_problem_review_click`}
                        className="group flex h-full flex-col justify-between relative overflow-hidden rounded-md bg-navy p-7 text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <div>
                          <p className="mb-3 text-lg leading-snug font-bold tracking-tight">
                            Not sure which one is yours?
                          </p>
                          <p className="mb-6 text-[0.9rem] leading-relaxed text-white/80">
                            Tell us where the game is stuck. Within 24 hours you
                            get a written fix plan and a fixed quote.
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-bright">
                          Get a free project review
                          <span className="transition-transform duration-200 group-hover:translate-x-1">
                            →
                          </span>
                        </span>
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
