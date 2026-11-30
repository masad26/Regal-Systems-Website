import { D1SectionHeading } from "@/components/marketing/d1-section-heading";

const guarantees = [
  {
    title: "Happy with the audit, or your money back.",
    body: "If you're not happy with the audit we deliver in week 1, tell us and you get your full $1,500 back. No questions asked.",
  },
  {
    title: "Targets met, or we keep working.",
    body: "For performance fixes, we agree measurable targets at kickoff (load time, crash rate, frame rate). If one isn't met, we keep working at no extra cost until it is.",
  },
];

export function D1Guarantee() {
  return (
    <section aria-labelledby="guarantee" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading id="guarantee" title="Our guarantee" />
        <div className="grid gap-5 md:grid-cols-2">
          {guarantees.map((g) => (
            <div
              key={g.title}
              className="rounded-md border-2 border-brand bg-surface p-6 shadow-sm sm:p-8 dark:border-gold"
            >
              <span
                aria-hidden="true"
                className="mb-4 flex size-10 items-center justify-center rounded-full bg-brand text-lg text-brand-ink dark:bg-gold dark:text-gold-ink"
              >
                ✓
              </span>
              <h3 className="mb-3 text-xl font-bold tracking-tight">{g.title}</h3>
              <p className="leading-relaxed text-text-muted">{g.body}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-text-muted text-pretty">
          We don&rsquo;t promise a specific retention number: that also depends
          on your ads, audience and market. We promise the work, the targets we
          control, and an honest measurement.
        </p>
      </div>
    </section>
  );
}
