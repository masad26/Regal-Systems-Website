import Image from "next/image";
import Link from "next/link";
import { testimonials, type Testimonial } from "@/content/testimonials";

// Homepage testimonials: attributed (photo, name, role, company), and led by
// the specific part of each quote rather than general praise.

function QuoteText({ t }: { t: Testimonial }) {
  const i = t.quote.indexOf(t.highlight);
  if (i === -1) return <>{t.quote}</>;
  return (
    <>
      {t.quote.slice(0, i)}
      <mark className="bg-gold-soft px-0.5 font-semibold text-text">{t.highlight}</mark>
      {t.quote.slice(i + t.highlight.length)}
    </>
  );
}

export function HomeTestimonials({ source = "home" }: { source?: string }) {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            From our clients
          </p>
          <h2
            id="testimonials-heading"
            className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            What they say we <span className="hl">actually did</span>
          </h2>
          <p className="text-text-muted text-pretty">
            Real names, real projects, in their own words.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.slug}>
              <figure className="reveal relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-3 font-display text-[7rem] leading-none font-bold text-gold/15"
                >
                  &rdquo;
                </span>
                <p className="mb-5 inline-flex w-fit items-center gap-2 font-mono text-[0.72rem] font-semibold text-brand dark:text-gold">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {t.result}
                </p>
                <blockquote className="mb-7 text-[0.95rem] leading-relaxed text-text-muted">
                  &ldquo;<QuoteText t={t} />&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3.5 border-t border-border pt-5">
                  <Image
                    src={t.photo}
                    alt={t.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-full border border-border object-cover"
                  />
                  <div className="min-w-0 text-[0.8rem] leading-snug">
                    <p className="text-[0.92rem] font-bold text-text">{t.name}</p>
                    <p className="text-text">
                      {t.title}
                      {t.company && <>, {t.company}</>}
                    </p>
                    <p className="text-text-muted">{t.context}</p>
                  </div>
                </figcaption>
                {t.caseStudySlug && (
                  <Link
                    href={`/case-studies/${t.caseStudySlug}`}
                    data-event={`${source}_testimonial_${t.slug}`}
                    className="group mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-brand dark:text-gold"
                  >
                    See the project
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </Link>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
