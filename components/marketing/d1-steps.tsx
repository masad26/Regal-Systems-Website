import { steps } from "@/content/d1-fix";
import { D1SectionHeading } from "@/components/marketing/d1-section-heading";

export function D1Steps() {
  return (
    <section aria-labelledby="how" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-7">
        <D1SectionHeading
          id="how"
          title="How you get there"
          intro="Three steps. Each one gives you something you can use, even if you stop there."
        />
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col rounded-md border border-border bg-surface p-6 shadow-sm sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 items-center justify-center rounded-md bg-brand font-mono text-lg font-bold text-brand-ink"
                >
                  {i + 1}
                </span>
                <span className="rounded-full bg-gold-soft px-3 py-1 font-mono text-xs font-semibold text-gold-text">
                  {step.when}
                </span>
              </div>
              <h3 className="mb-3 text-lg leading-snug font-bold tracking-tight">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}{" "}
                <span className="sr-only">({step.when.toLowerCase()})</span>
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-10 max-w-3xl rounded-md border-l-4 border-gold bg-surface-sunken px-6 py-5 leading-relaxed text-pretty">
          <strong className="font-semibold">Why it works:</strong> we diagnose
          from your data and real devices, not guesswork. We fix only what the
          evidence points to. And every change is measured, so nothing rests on
          our word.
        </p>
      </div>
    </section>
  );
}
