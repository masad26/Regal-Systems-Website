import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { PillarsStrip } from "@/components/marketing/pillars-strip";
import { LanesSection } from "@/components/marketing/lanes-section";
import { PricingPreview } from "@/components/marketing/pricing-preview";
import { HomeCaseStudies } from "@/components/marketing/home-case-studies";
import { CtaBand } from "@/components/marketing/cta-band";
import { SiteFooter } from "@/components/marketing/site-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { breadcrumbSchema } from "@/lib/seo/breadcrumb";

export function generateMetadata(): Metadata {
  return {
    title: { absolute: "Regal Systems: Coding Your Ideas" },
    description:
      "Regal Systems builds for two kinds of ambition: indie game studios shipping the next great game, and founders shipping the next great product. Real prices, real metrics, no sales call required to find out either.",
    alternates: { canonical: "/" },
  };
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <PillarsStrip />
        <LanesSection />
        <PricingPreview />
        <HomeCaseStudies />
        <CtaBand />
      </main>
      <SiteFooter />
      <JsonLd
        data={[organizationSchema(), breadcrumbSchema([{ name: "Home", path: "/" }])]}
      />
    </>
  );
}
