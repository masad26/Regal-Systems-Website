import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { checks, type CheckSource } from "@/content/d1-audit";

const sourceStyle: Record<CheckSource, string> = {
  Public: "border-border text-text-muted",
  "Test build": "border-brand/40 text-brand dark:border-gold/40 dark:text-gold",
  "Your data": "border-gold/50 bg-gold-soft text-gold-text",
};

export function AuditChecks() {
  return (
    <section aria-labelledby="checks" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading
          id="checks"
          eyebrow="What's inside"
          title="8 checks, each with a video, chart or benchmark"
          intro="These are the 8 most common reasons players quit hybrid-casual and puzzle games on day one. Five of them need nothing from you but your game's store link."
        />

        <ol className="grid gap-4 sm:grid-cols-2">
          {checks.map((c, i) => (
            <li
              key={c.title}
              className="flex gap-4 rounded-md border border-border bg-surface p-5 shadow-sm sm:p-6"
            >
              <span
                aria-hidden="true"
                className="font-mono text-sm font-bold text-gold-text"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold tracking-tight">{c.title}</h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold tracking-[0.06em] uppercase ${sourceStyle[c.source]}`}
                  >
                    <span className="sr-only">Uses: </span>
                    {c.source}
                  </span>
                </div>
                <p className="text-[0.93rem] leading-relaxed text-text-muted">{c.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
