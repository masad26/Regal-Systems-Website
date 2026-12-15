import Link from "next/link";
import { YouTubeLite } from "@/components/marketing/youtube-lite";
import { featuredCaseStudy as f, homeCaseStudies } from "@/content/home-case-studies";

// Homepage case studies from real contracts: led by the result, framed as
// before/after. Content and the rules it follows are in content/home-case-studies.ts.

function BeforeAfter({ before, after }: { before: string; after: string }) {
  return (
    <dl className="mb-6 grid gap-3 text-[0.88rem] leading-relaxed">
      <div className="flex gap-3">
        <dt className="w-14 shrink-0 pt-0.5 font-mono text-[0.7rem] font-semibold tracking-[0.08em] text-text-faint uppercase">
          Before
        </dt>
        <dd className="text-text-muted">{before}</dd>
      </div>
      <div className="flex gap-3">
        <dt className="w-14 shrink-0 pt-0.5 font-mono text-[0.7rem] font-semibold tracking-[0.08em] text-gold-text uppercase">
          After
        </dt>
        <dd className="font-medium text-text">{after}</dd>
      </div>
    </dl>
  );
}

function Tag({ children, lane }: { children: React.ReactNode; lane: "game" | "startup" }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] uppercase ${
        lane === "game" ? "bg-brand text-brand-ink" : "bg-gold text-gold-ink"
      }`}
    >
      {children}
    </span>
  );
}

function ReadLink({ slug }: { slug: string }) {
  return (
    <Link
      href={`/case-studies/${slug}`}
      data-event={`home_case_study_${slug}`}
      className="group mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
    >
      Read the case study
      <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
    </Link>
  );
}

export function HomeCaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Case studies
          </p>
          <h2
            id="case-studies-heading"
            className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            What <span className="hl">changed</span> after we stepped in
          </h2>
          <p className="text-text-muted text-pretty">
            Real contracts: where each project was when it reached us, and where
            it ended up. Client names stay private until they say otherwise.
          </p>
        </div>

        {/* Featured: the one project whose client approved the demo video. */}
        <article className="reveal mb-5 grid overflow-hidden rounded-md border border-border bg-surface shadow-[0_24px_60px_-30px_rgb(27_34_70/0.45)] lg:grid-cols-[1.15fr_1fr]">
          <div className="bg-brand lg:flex lg:items-center">
            <div className="w-full">
              <YouTubeLite
                id={f.video.id}
                title={f.video.title}
                poster={f.video.poster}
                event="home_case_study_video_play"
              />
            </div>
          </div>
          <div className="flex flex-col p-7 sm:p-9">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <Tag lane="game">{f.tag}</Tag>
              <span className="text-sm font-semibold">{f.client}</span>
            </div>
            <h3 className="mb-5 text-2xl font-bold tracking-tight text-balance">{f.title}</h3>
            <BeforeAfter before={f.before} after={f.after} />
            <figure className="mb-5 border-l-2 border-gold pl-4">
              <blockquote className="text-[0.95rem] leading-relaxed italic">
                &ldquo;{f.quote.text}&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-[0.78rem] text-text-muted">{f.quote.by}</figcaption>
            </figure>
            <p className="mb-6 inline-flex w-fit items-center gap-2 font-mono text-[0.75rem] font-semibold text-brand dark:text-gold">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              {f.result}
            </p>
            <ReadLink slug={f.slug} />
          </div>
        </article>

        <div className="grid gap-5 md:grid-cols-2">
          {homeCaseStudies.map((cs) => (
            <article
              key={cs.key}
              className="reveal flex flex-col rounded-md border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg sm:p-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <Tag lane={cs.lane}>{cs.tag}</Tag>
                <span className="text-sm font-semibold">{cs.client}</span>
              </div>
              <p className="mb-1 font-mono text-3xl font-bold text-brand dark:text-gold">{cs.metric}</p>
              <p className="mb-6 text-sm text-text-muted">{cs.metricLabel}</p>
              <BeforeAfter before={cs.before} after={cs.after} />
              {cs.quote && (
                <figure className="mb-6 border-l-2 border-gold pl-4">
                  <blockquote className="text-[0.9rem] leading-relaxed italic">
                    &ldquo;{cs.quote.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-2 text-[0.78rem] text-text-muted">{cs.quote.by}</figcaption>
                </figure>
              )}
              <ReadLink slug={cs.slug} />
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
          >
            View all case studies
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
