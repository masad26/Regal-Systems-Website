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
            Flagship Title Case Study
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            We prototyped the mechanic before touching the art
          </h2>
        </div>

        <div className="mb-16 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 leading-relaxed text-text-muted text-pretty">
              The client&rsquo;s flagship title shipped with a swap-to-match
              interaction. They wanted to test a tap-to-connect system in its
              place, but weren&rsquo;t ready to commit a full production cycle
              on an unproven idea. So we built the new mechanic first: a
              working prototype, stripped of art and polish, made purely to
              test the feel.
            </p>
            <p className="mb-8 leading-relaxed text-text-muted text-pretty">
              It held up. We&rsquo;re now moving into the look and feel of
              the full game.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-[0.72rem] font-semibold tracking-[0.05em] text-text-muted uppercase">
                Replaces: Swap-to-match
              </span>
              <span className="rounded-full bg-brand px-3.5 py-1.5 font-mono text-[0.72rem] font-semibold tracking-[0.05em] text-brand-ink uppercase">
                New: Tap-to-connect
              </span>
            </div>

            <p className="mt-8 font-mono text-xs text-text-faint">
              Status: mechanic validated. Now in art and UI polish.
            </p>
          </div>

          <div className="mx-auto w-full max-w-xs">
            <div className="rounded-2xl border border-border bg-surface-sunken p-2 shadow-lg">
              <div className="aspect-square overflow-hidden rounded-xl bg-black">
                <video
                  className="h-full w-full object-cover"
                  src="/videos/puzzle/fruit-blast-mechanic-demo.mp4"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  Your browser doesn&rsquo;t support embedded video.
                </video>
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-[0.7rem] text-text-faint">
              Early prototype build. Placeholder art, mechanic-first.
            </p>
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
      </div>
    </section>
  );
}
