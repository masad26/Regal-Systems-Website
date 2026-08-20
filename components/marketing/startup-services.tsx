import Link from "next/link";

const services = [
  {
    title: "MVP Development",
    tag: "Flagship offer",
    body: "A scoped build against a fixed price band and a real deadline, not an open-ended hourly estimate.",
  },
  {
    title: "Product Scope Sprint",
    tag: "Free",
    body: "A free, fixed-length engagement that turns a rough idea into a real spec and a detailed report within 24 hours, before you commit to a build.",
  },
  {
    title: "Dedicated Product Team",
    tag: "Post-launch",
    body: "A team that stays on after launch to iterate, scale, and ship the next release, so the relationship doesn't end at v1.",
  },
  {
    title: "AI Feature Integration",
    tag: "Bolt-on",
    body: "A scoped AI feature added to your existing product, not a full platform rebuild.",
  },
];

export function StartupServices() {
  return (
    <section className="bg-surface-sunken py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Four ways in
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Book the exact stage of the product you need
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
              <span className="mb-4 inline-block rounded-full bg-gold px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-gold-ink uppercase">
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
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-gold-ink dark:text-gold"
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
