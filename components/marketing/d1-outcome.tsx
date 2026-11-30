import { outcomes } from "@/content/d1-fix";

export function D1Outcome() {
  return (
    <section
      aria-labelledby="outcome"
      className="bg-brand py-16 text-brand-ink sm:py-24 dark:bg-surface dark:text-text"
    >
      <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-7 md:grid-cols-[1.1fr_1fr] md:items-start">
        <div>
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-[#dcb56c] uppercase">
            The outcome
          </p>
          <h2
            id="outcome"
            className="mb-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Keep the players you pay for
          </h2>
          <p className="text-lg leading-relaxed opacity-85 text-pretty">
            Right now, a weak day one means part of every ad dollar walks out
            within 24 hours. Fix it, and the same budget brings more players
            who stay, each player earns you more over time, and growth becomes
            a choice instead of a gamble.
          </p>
        </div>

        <div className="rounded-md border border-white/15 bg-white/5 p-6 sm:p-8 dark:border-border dark:bg-bg">
          <h3 className="mb-5 font-mono text-xs font-semibold tracking-[0.1em] text-[#dcb56c] uppercase">
            What that looks like after 6 weeks
          </h3>
          <ul className="flex flex-col gap-4">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#dcb56c] text-sm font-bold text-[#201804]"
                >
                  ✓
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
