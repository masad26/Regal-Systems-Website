// Shared route logic for the problem offer pages under both lane segments:
// static params, metadata and the page itself (with Service + BreadcrumbList
// JSON-LD), so the two [problem]/page.tsx files stay three lines each.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ProblemOfferPage } from "@/components/marketing/problem-offer";
import { GoogleAdsTag } from "@/components/analytics/google-ads-tag";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";
import { breadcrumbSchema } from "@/lib/seo/breadcrumb";
import { socialImageMetadata } from "@/lib/seo/social";
import {
  getOffer,
  getOffersByLane,
  laneBase,
  offerHref,
  type Lane,
} from "@/content/problem-offers";

type Params = { params: Promise<{ problem: string }> };

export function problemOfferRoute(lane: Lane) {
  function generateStaticParams() {
    return getOffersByLane(lane).map((o) => ({ problem: o.slug }));
  }

  async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { problem } = await params;
    const offer = getOffer(lane, problem);
    if (!offer) return {};
    return {
      title: offer.metaTitle,
      description: offer.metaDescription,
      alternates: { canonical: offerHref(offer) },
      ...socialImageMetadata({
        path: offerHref(offer),
        title: offer.metaTitle,
        description: offer.metaDescription,
        image: `/og/${offer.slug}.jpg`,
        alt: `${offer.metaTitle}. ${offer.entry.name} in 24 hours.`,
      }),
    };
  }

  async function Page({ params }: Params) {
    const { problem } = await params;
    const offer = getOffer(lane, problem);
    if (!offer) notFound();

    return (
      <>
        <SiteHeader />
        <main id="main-content">
          <ProblemOfferPage offer={offer} />
        </main>
        <SiteFooter />
        {/* Google Ads campaigns land on these pages (config/analytics.ts). */}
        <GoogleAdsTag />
        <JsonLd
          data={[
            organizationSchema(),
            serviceSchema({
              name: offer.metaTitle,
              serviceType: offer.serviceName,
              description: offer.metaDescription,
            }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: laneBase[lane].name, path: laneBase[lane].path },
              { name: offer.shortName, path: offerHref(offer) },
            ]),
          ]}
        />
      </>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
