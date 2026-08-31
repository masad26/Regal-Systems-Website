const craftPoints = [
  {
    title: "Feel first",
    body: "Every mechanic is prototyped for feel before it's polished for looks.",
  },
  {
    title: "Levels that teach themselves",
    body: "Difficulty curves designed to onboard players without a tutorial wall.",
  },
  {
    title: "Built for retention",
    body: "Session length and reward pacing tuned for real mobile play patterns.",
  },
];

export function PuzzleShowcase() {
  return (
    <section id="game" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Flagship Title, In Development
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            A puzzle title built to show what we do
          </h2>
          <p className="text-text-muted text-pretty">
            Screenshots and gameplay footage land here once the build is
            ready to show. In the meantime, here&rsquo;s how we approach
            puzzle mechanics.
          </p>
        </div>

        {/*
          Placeholder media slot: no flagship game asset exists yet.
          Swap for a real screenshot, GIF, or video once one is ready,
          rather than shipping a broken image reference.
        */}
        <div className="relative mb-14 aspect-video overflow-hidden rounded-md border border-dashed border-border bg-surface-sunken">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(color-mix(in srgb, var(--brand) 14%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--brand) 14%, transparent) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative flex h-full items-center justify-center">
            <span className="font-mono text-xs font-semibold tracking-[0.1em] text-text-faint uppercase">
              Gameplay preview coming soon
            </span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {craftPoints.map((p) => (
            <div
              key={p.title}
              className="rounded-md border border-border bg-surface p-6"
            >
              <h3 className="mb-2 text-lg font-bold tracking-tight">
                {p.title}
              </h3>
              <p className="text-[0.86rem] leading-relaxed text-text-muted">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-xs text-text-faint">
          Install &amp; retention metrics: tracking in progress, added once
          available.
        </p>
      </div>
    </section>
  );
}
