const models = [
  {
    title: "Slot-In Co-Development",
    subtitle: "For teams with a game already in motion",
    points: [
      "You keep creative and technical ownership",
      "We work inside your existing repo, tools, and cadence",
      "Book a sprint, a feature, or a single production gap",
    ],
  },
  {
    title: "Full-Cycle Build",
    subtitle: "For a concept that needs a studio behind it",
    points: [
      "Concept through launch on Google Play and the App Store",
      "One accountable team across Unity, art, and QA",
      "Fixed milestones scoped before work starts",
    ],
  },
];

export function GameDevEngagement() {
  return (
    <section className="bg-surface-sunken py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Two ways to work with us
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Plug in where you need us, not where we need you
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {models.map((m) => (
            <div
              key={m.title}
              className="rounded-md border border-border bg-surface p-8"
            >
              <h3 className="mb-1.5 text-xl font-bold tracking-tight">
                {m.title}
              </h3>
              <p className="mb-5 text-sm text-text-faint">{m.subtitle}</p>
              <ul className="flex flex-col gap-3">
                {m.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-baseline gap-2.5 text-sm text-text"
                  >
                    <span className="font-mono text-[0.75em] text-brand dark:text-gold">
                      ➤
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
