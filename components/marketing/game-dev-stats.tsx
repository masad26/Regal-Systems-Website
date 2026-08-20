const stats = [
  { value: "2018", label: "Building Unity games since" },
  { value: "40+", label: "Projects delivered on Upwork" },
  { value: "3,000+", label: "Hours delivered on Upwork" },
  { value: "$300K+", label: "Client revenue, Upwork + direct" },
  { value: "Top Rated", label: "Upwork agency status" },
  { value: "2", label: "Play Store studio accounts managed" },
];

export function GameDevStats() {
  return (
    <section className="border-b border-border py-14">
      <div className="mx-auto max-w-6xl px-7">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-6">
              <p className="mb-1.5 font-mono text-2xl font-bold text-brand dark:text-gold">
                {s.value}
              </p>
              <p className="text-[0.8rem] leading-relaxed text-text-muted">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
