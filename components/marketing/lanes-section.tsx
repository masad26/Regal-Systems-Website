import Link from "next/link";

const lanes = [
  {
    key: "game",
    tag: "Game Development",
    title: "Game Development Outsourcing",
    line: "Plug in where you need us (a co-dev sprint, an art pass, a full build) without losing your team's fingerprints on the game.",
    services: [
      "Co-Development & Production Support",
      "Full-Cycle Game Development",
      "Art, Animation & VFX",
      "Porting & QA",
    ],
    href: "/game-development-outsourcing",
    linkLabel: "Explore game dev outsourcing",
    card: "bg-brand-soft",
    tagClass: "bg-brand text-brand-ink",
    linkClass: "text-brand dark:text-brand",
  },
  {
    key: "startup",
    tag: "Startup Development",
    title: "Startup App & Product Development",
    line: "A scoped MVP, a stated price, a real deadline: see the number before you ever book a call.",
    services: [
      "MVP Development",
      "Product Scope Sprint",
      "Dedicated Product Team",
      "AI Feature Integration",
    ],
    href: "/startup-app-development",
    linkLabel: "Explore startup development",
    card: "bg-gold-soft",
    tagClass: "bg-gold text-gold-ink",
    linkClass: "text-gold-ink dark:text-gold",
  },
];

export function LanesSection() {
  return (
    <section id="lanes" className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Two lanes, one studio
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Built for a different kind of ambition, twice
          </h2>
          <p className="text-text-muted text-pretty">
            Game studios and startup founders need different proof and a
            different process, so we run two real engagement models instead
            of one generic service list.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {lanes.map((lane) => (
            <article
              key={lane.key}
              className={`rounded-md border border-border p-9 transition-transform duration-250 hover:-translate-y-1 hover:shadow-xl ${lane.card}`}
            >
              <span
                className={`mb-5 inline-block rounded-full px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] uppercase ${lane.tagClass}`}
              >
                {lane.tag}
              </span>
              <h3 className="mb-2.5 text-2xl font-bold tracking-tight">
                {lane.title}
              </h3>
              <p className="mb-6.5 text-[0.95rem] leading-relaxed text-text-muted">
                {lane.line}
              </p>
              <ul className="mb-7.5 flex flex-col gap-3">
                {lane.services.map((s) => (
                  <li key={s} className="flex items-baseline gap-2.5 text-sm text-text">
                    <span className="font-mono text-[0.75em]">➤</span>
                    {s}
                  </li>
                ))}
              </ul>
              <Link
                href={lane.href}
                className={`group inline-flex items-center gap-1.5 text-sm font-semibold ${lane.linkClass}`}
              >
                {lane.linkLabel}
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
