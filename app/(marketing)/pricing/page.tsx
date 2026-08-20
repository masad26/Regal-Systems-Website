import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { CtaBand } from "@/components/marketing/cta-band";
import { PricingTierGroup } from "@/components/marketing/pricing-tier-group";
import { PricingServiceCard } from "@/components/marketing/pricing-service-card";
import { PricingFaq } from "@/components/marketing/pricing-faq";
import { getPricingByLane, pricingFaqs } from "@/content/pricing";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { faqPageSchema } from "@/lib/seo/faq";

export function generateMetadata(): Metadata {
  return {
    title: "Pricing",
    description:
      "Stated price bands for game development and startup product work: tiered fixed-fee builds, a flat porting rate, a $30/hour rate for hourly lines, and a free Product Scope Sprint.",
    alternates: { canonical: "/pricing" },
  };
}

function LaneSection({
  lane,
  tag,
  title,
  accentBg,
  accentText,
}: {
  lane: "game" | "startup";
  tag: string;
  title: string;
  accentBg: string;
  accentText: string;
}) {
  const entries = getPricingByLane(lane);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <p
            className={`mb-3.5 inline-block rounded-full px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] uppercase ${accentBg} ${accentText}`}
          >
            {tag}
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {entries.map((entry) =>
            entry.kind === "tiered" ? (
              <PricingTierGroup key={entry.slug} entry={entry} />
            ) : (
              <PricingServiceCard key={entry.slug} entry={entry} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border py-20">
          <div className="mx-auto max-w-2xl px-7 text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-brand-ink uppercase">
              Pricing
            </span>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Priced upfront, not hidden behind a call
            </h1>
            <p className="text-text-muted text-pretty">
              Every service line below carries a stated number: a tier, a
              flat rate, an hourly rate, or a free report. Nothing here
              requires a sales call to find out.
            </p>
          </div>
        </section>

        <LaneSection
          lane="game"
          tag="Game Development"
          title="Game development pricing"
          accentBg="bg-brand"
          accentText="text-brand-ink"
        />

        <div className="border-t border-border" />

        <LaneSection
          lane="startup"
          tag="Startup Development"
          title="Startup product pricing"
          accentBg="bg-gold"
          accentText="text-gold-ink"
        />

        <PricingFaq />
        <CtaBand />
      </main>
      <SiteFooter />
      <JsonLd data={[organizationSchema(), faqPageSchema(pricingFaqs)]} />
    </>
  );
}
