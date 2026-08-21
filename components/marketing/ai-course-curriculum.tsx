import { curriculum } from "@/content/ai-course";

export function AiCourseCurriculum() {
  return (
    <section className="border-t border-border bg-surface-sunken py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Curriculum
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Four weeks, one week at a time
          </h2>
          <p className="text-text-muted text-pretty">
            Each week builds on the last, ending with a real, deployed
            website you can put a price on.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {curriculum.map((w) => (
            <div
              key={w.week}
              className="rounded-md border border-border bg-surface p-6"
            >
              <p className="mb-3 font-mono text-2xl font-bold text-gold-ink dark:text-gold">
                Week {w.week}
              </p>
              <h3 className="mb-3 text-lg font-bold tracking-tight">
                {w.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {w.topics.map((t) => (
                  <li
                    key={t}
                    className="flex items-baseline gap-2 text-[0.83rem] leading-relaxed text-text-muted"
                  >
                    <span className="font-mono text-[0.7em] text-gold-ink dark:text-gold">
                      ➤
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
