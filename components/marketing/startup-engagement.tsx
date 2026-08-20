const models = [
  {
    title: "Scope Sprint First",
    subtitle: "For founders without a locked spec yet",
    points: [
      "A free, fixed-length discovery engagement",
      "Ends in a real spec and a detailed report within 24 hours",
      "No obligation to continue past the sprint",
    ],
  },
  {
    title: "Full MVP Build",
    subtitle: "For founders ready to build now",
    points: [
      "Fixed price band, fixed timeline, agreed scope",
      "One accountable team from kickoff to launch",
      "Dedicated Product Team available to continue after ship",
    ],
  },
];

export function StartupEngagement() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Two ways to work with us
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Start with a sprint, or start with a build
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
                    <span className="font-mono text-[0.75em] text-gold-ink dark:text-gold">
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
