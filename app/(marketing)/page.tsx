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
    title: { absolute: "Unity Game Development Studio | Regal Systems" },
    description:
      "Unity game development studio. We finish stuck or nearly done games, add ads and in-app purchases, and launch on Google Play and the App Store.",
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
