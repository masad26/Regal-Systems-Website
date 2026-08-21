import { courseBatches, LOCATION } from "@/content/ai-course";

export function AiCourseBatches() {
  return (
    <section id="batches" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Batches
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Pick a weekend slot that works for you
          </h2>
          <p className="text-text-muted text-pretty">
            In person at {LOCATION}. Each batch is capped at 5 seats.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {courseBatches.map((b) => (
            <div
              key={b.id}
              className="rounded-md border border-border bg-surface p-6"
            >
              <p className="mb-1.5 text-sm font-semibold text-text-muted">
                {b.day}
              </p>
              <p className="mb-0.5 font-mono text-xl font-bold text-gold-ink dark:text-gold">
                {b.startTime} - {b.endTime}
              </p>
              <p className="text-xs text-text-faint">
                {b.seatsTotal} seats
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
