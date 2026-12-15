import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { CtaBand } from "@/components/marketing/cta-band";
import { YouTubeLite } from "@/components/marketing/youtube-lite";
import { caseStudies, getCaseStudyBySlug } from "@/content/case-studies";
import { JsonLd } from "@/lib/seo/json-ld";
import { articleSchema } from "@/lib/seo/article";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return {
    title: cs.title,
    description: cs.description,
    alternates: { canonical: `/case-studies/${cs.slug}` },
  };
}

const lanes = {
  game: { href: "/game-development-outsourcing", label: "game development outsourcing" },
  startup: { href: "/startup-app-development", label: "startup app development" },
};

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
      {children}
    </h2>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();
  const lane = lanes[cs.lane];

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <article className="py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-7">
            <Link
              href="/case-studies"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text"
            >
              ← All case studies
            </Link>

            <span
              className={`mb-5 block w-fit rounded-full px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] uppercase ${
                cs.lane === "game" ? "bg-brand text-brand-ink" : "bg-gold text-gold-ink"
              }`}
            >
              {cs.serviceLine}
            </span>

            <h1 className="mb-8 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
              {cs.title}
            </h1>

            <dl className="mb-10 grid grid-cols-2 gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-4">
              {[
                { label: "Result", value: cs.metric },
                { label: "Client", value: cs.client },
                { label: "When", value: cs.timeframe },
                { label: "Platform", value: cs.platform },
              ].map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end bg-surface p-4">
                  <dt className="text-[0.72rem] text-text-muted">{f.label}</dt>
                  <dd className="mb-1 text-[0.9rem] leading-snug font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>

            {cs.video && (
              <div className="mb-12 overflow-hidden rounded-md border border-border bg-brand">
                <YouTubeLite
                  id={cs.video.id}
                  title={cs.video.title}
                  poster={cs.video.poster}
                  event="case_study_video_play"
                />
              </div>
            )}

            <section className="mb-10">
              <Heading>Where it started</Heading>
              <p className="mb-4 text-lg leading-relaxed text-pretty">{cs.situation}</p>
              {cs.jobPostQuote && (
                <p className="border-l-2 border-border pl-4 text-[0.92rem] leading-relaxed text-text-muted italic">
                  From the client&apos;s brief: &ldquo;{cs.jobPostQuote}&rdquo;
                </p>
              )}
            </section>

            <section className="mb-10">
              <Heading>What we did</Heading>
              <ul className="flex flex-col gap-3">
                {cs.whatWeDid.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="mt-0.5 font-mono text-[0.75em] text-gold-text">
                      ➤
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-10">
              <Heading>The result</Heading>
              <p className="mb-1 font-mono text-3xl font-bold text-brand dark:text-gold">{cs.metric}</p>
              <p className="mb-5 text-sm text-text-muted">{cs.metricLabel}</p>
              <ul className="flex flex-col gap-2.5">
                {cs.results.map((r) => (
                  <li key={r} className="flex gap-3 font-medium leading-relaxed">
                    <span aria-hidden="true" className="text-gold-text">✓</span>
                    {r}
                  </li>
                ))}
              </ul>
            </section>

            {cs.quote && (
              <figure className="mb-10 rounded-md border border-border bg-surface-sunken p-6">
                <blockquote className="mb-3 leading-relaxed italic">&ldquo;{cs.quote.text}&rdquo;</blockquote>
                <figcaption className="text-sm text-text-muted">{cs.quote.by}</figcaption>
              </figure>
            )}

            <p className="mb-8 text-[0.8rem] text-text-muted">
              From a real contract. The client&apos;s name is kept private until they agree to be named.
            </p>

            <Link
              href={lane.href}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
            >
              See how we handle {lane.label}
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </article>

        <CtaBand lane={cs.lane} />
      </main>
      <SiteFooter />
      <JsonLd
        data={articleSchema({
          headline: cs.title,
          description: cs.description,
          slug: cs.slug,
        })}
      />
    </>
  );
}
