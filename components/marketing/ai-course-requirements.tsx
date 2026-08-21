const points = [
  {
    title: "Practice-based, not lecture-based",
    body: "Every session is hands-on. You'll be building, automating, and shipping from day one instead of watching slides.",
  },
  {
    title: "One requirement: a laptop",
    body: "That's it. No prior coding experience or AI background needed, we start from the basics and build up together.",
  },
  {
    title: "Small batches, real attention",
    body: "Just 5 students per batch, so there's room for real questions and real feedback on your own project.",
  },
];

export function AiCourseRequirements() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            How this course works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Built for learning by doing
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {points.map((p) => (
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
