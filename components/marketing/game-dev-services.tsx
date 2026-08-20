import Link from "next/link";

const services = [
  {
    title: "Co-Development & Production Support",
    tag: "Most flexible",
    body: "Slot into your existing Unity pipeline for a sprint or a single feature. No full handoff, no loss of creative control.",
  },
  {
    title: "Full-Cycle Game Development",
    tag: "Concept to release",
    body: "End-to-end Unity development (Unreal and Godot too), from prototype through shipped, certified build.",
  },
  {
    title: "Art, Animation & VFX",
    tag: "Standalone or bundled",
    body: "A dedicated art pass, animation set, or VFX system, sold on its own or folded into a full build.",
  },
  {
    title: "Porting & QA",
    tag: "Cross-platform",
    body: "Cross-platform porting and certification, backed by two live Play Store accounts we manage day to day.",
  },
];

export function GameDevServices() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Four ways in
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Book the exact slice of production you need
          </h2>
          <p className="text-text-muted text-pretty">
            Every line is bookable on its own. Full pricing is scoped through
            the estimator, never hidden behind a &ldquo;request a quote&rdquo;
            form.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="rounded-md border border-border bg-surface p-7 transition-transform duration-250 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="mb-4 inline-block rounded-full bg-brand px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-brand-ink uppercase">
                {s.tag}
              </span>
              <h3 className="mb-2.5 text-xl font-bold tracking-tight">
                {s.title}
              </h3>
              <p className="mb-5 text-[0.9rem] leading-relaxed text-text-muted">
                {s.body}
              </p>
              <Link
                href="/estimator"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
              >
                Get a scoped estimate
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
