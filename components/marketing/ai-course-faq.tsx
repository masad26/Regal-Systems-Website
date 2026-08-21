import { courseFaqs } from "@/content/ai-course";

export function AiCourseFaq() {
  return (
    <section className="bg-surface-sunken py-24">
      <div className="mx-auto max-w-3xl px-7">
        <div className="mb-14 text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Course FAQ
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Questions about the course, answered here
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {courseFaqs.map((f) => (
            <div
              key={f.question}
              className="rounded-md border border-border bg-surface p-6 shadow-sm"
            >
              <p className="mb-2.5 text-[0.96rem] font-semibold">
                <span className="font-mono font-bold text-gold-text">Q. </span>
                {f.question}
              </p>
              <p className="text-[0.86rem] leading-relaxed text-text-muted">
                {f.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
