import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { HomeProofStrip } from "@/components/marketing/home-proof-strip";
import { ServicesByProblem } from "@/components/marketing/services-by-problem";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { HomeCaseStudies } from "@/components/marketing/home-case-studies";
import { PricingPreview } from "@/components/marketing/pricing-preview";
import { HomeTestimonials } from "@/components/marketing/home-testimonials";
import { HomeFaq } from "@/components/marketing/home-faq";
import { CtaBand } from "@/components/marketing/cta-band";
import { SiteFooter } from "@/components/marketing/site-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { breadcrumbSchema } from "@/lib/seo/breadcrumb";
import { faqPageSchema } from "@/lib/seo/faq";
import { homeFaq } from "@/content/home-faq";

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
        <HomeProofStrip />
        <ServicesByProblem />
        <HowItWorks />
        <HomeCaseStudies />
        <PricingPreview />
        <HomeTestimonials />
        <HomeFaq />
        <CtaBand />
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          faqPageSchema(homeFaq),
        ]}
      />
    </>
  );
}
