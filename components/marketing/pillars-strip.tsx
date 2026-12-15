const pillars = [
  {
    num: "01",
    title: "Fixed quote first",
    body: "We look at your project and agree a fixed price before any work starts.",
  },
  {
    num: "02",
    title: "Proven in numbers",
    body: "Every case study carries a metric, not just a client name.",
  },
  {
    num: "03",
    title: "Built for your world",
    body: "Two real engagement models, not one list stretched across both.",
  },
  {
    num: "04",
    title: "Start lighter",
    body: "A free project review in 24 hours, before any sales call.",
  },
];

export function PillarsStrip() {
  return (
    <section className="border-b border-border py-14">
      <div className="mx-auto max-w-6xl px-7">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-4">
          {pillars.map((p) => (
            <div key={p.num} className="bg-surface p-6">
              <p className="mb-2.5 font-mono text-xs text-gold-text">{p.num}</p>
              <h2 className="mb-1.5 text-[0.96rem] font-semibold">{p.title}</h2>
              <p className="text-[0.82rem] leading-relaxed text-text-muted">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
