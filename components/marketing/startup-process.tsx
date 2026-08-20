const steps = [
  {
    step: "01",
    title: "Scope Sprint",
    body: "A free, fixed-length discovery engagement that turns a rough idea into a real spec and a detailed report within 24 hours, not a sales call in disguise.",
  },
  {
    step: "02",
    title: "Build",
    body: "MVP development against the agreed scope. Fixed price band, fixed timeline, no surprise change orders.",
  },
  {
    step: "03",
    title: "Launch",
    body: "Shipped to production, app-store submission and QA handled end to end.",
  },
  {
    step: "04",
    title: "Scale",
    body: "A Dedicated Product Team picks up iteration, or a scoped AI Feature Integration bolts onto what you shipped.",
  },
];

export function StartupProcess() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            A named process, not a black box
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Scope, build, launch, scale
          </h2>
          <p className="text-text-muted text-pretty">
            Four stages, each one bookable on its own. You can stop after the
            Scope Sprint with no obligation to continue.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="rounded-md border border-border bg-surface p-6"
            >
              <p className="mb-3 font-mono text-2xl font-bold text-gold-ink dark:text-gold">
                {s.step}
              </p>
              <h3 className="mb-2 text-lg font-bold tracking-tight">
                {s.title}
              </h3>
              <p className="text-[0.86rem] leading-relaxed text-text-muted">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
