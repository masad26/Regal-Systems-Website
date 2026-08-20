import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { CtaBand } from "@/components/marketing/cta-band";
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

const laneHref: Record<string, string> = {
  game: "/game-development-outsourcing",
  startup: "/startup-app-development",
};

const laneLabel: Record<string, string> = {
  game: "Game Development Outsourcing",
  startup: "Startup App & Product Development",
};

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-7">
            <Link
              href="/case-studies"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text"
            >
              ← All case studies
            </Link>

            <span className="mb-5 inline-block rounded-full bg-brand px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-brand-ink uppercase">
              {cs.serviceLine}
            </span>

            <h1 className="mb-6 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
              {cs.title}
            </h1>

            <div className="mb-9 flex flex-wrap gap-7">
              {[
                { label: "Timeframe", value: cs.timeframe },
                { label: "Team size", value: cs.teamSize },
                { label: "Platform / Engine", value: cs.platformEngine },
              ].map((stat) => (
                <div key={stat.label} className="text-[0.82rem] text-text-muted">
                  {stat.label}
                  <b className="mt-0.5 block font-mono text-lg text-text">
                    {stat.value}
                  </b>
                </div>
              ))}
            </div>

            <p className="mb-9 text-lg leading-relaxed text-text text-pretty">
              {cs.narrative}
            </p>

            <blockquote className="mb-9 rounded-md border border-border bg-surface-sunken p-6">
              <p className="mb-4 leading-relaxed text-text italic">
                &ldquo;{cs.quote}&rdquo;
              </p>
              <footer className="text-sm text-text-muted">
                <span className="font-semibold text-text">{cs.clientName}</span>
                {" "}&middot; {cs.clientDesignation}
                <br />
                {cs.clientLocation}
              </footer>
            </blockquote>

            {cs.links && cs.links.length > 0 && (
              <div className="mb-9 flex flex-wrap gap-3.5">
                {cs.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-[3px] border border-border px-4 py-2 text-sm font-semibold hover:border-brand"
                  >
                    View on {link.label}
                    <span className="text-xs transition-transform duration-200 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            )}

            <Link
              href={laneHref[cs.lane]}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
            >
              Explore {laneLabel[cs.lane]}
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </section>

        <CtaBand />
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
