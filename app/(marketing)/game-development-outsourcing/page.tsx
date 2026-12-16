import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { GameDevHero } from "@/components/marketing/game-dev-hero";
import { HomeProofStrip } from "@/components/marketing/home-proof-strip";
import { ServicesByProblem } from "@/components/marketing/services-by-problem";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { GameDevEngagement } from "@/components/marketing/game-dev-engagement";
import { GameDevCaseStudies } from "@/components/marketing/game-dev-case-studies";
import { HomeTestimonials } from "@/components/marketing/home-testimonials";
import { CtaBand } from "@/components/marketing/cta-band";
import { SiteFooter } from "@/components/marketing/site-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";

export function generateMetadata(): Metadata {
  return {
    title: "Unity Game Development Company and Outsourcing Studio",
    description:
      "Unity game development company for indie studios. We finish stuck games, add ads and in-app purchases, and launch on both stores. Free 24-hour review.",
    alternates: { canonical: "/game-development-outsourcing" },
  };
}

const services = [
  {
    name: "Co-Development & Production Support",
    serviceType: "Game co-development outsourcing",
    description:
      "Slots into an existing Unity team's pipeline for a sprint or a feature without a full handoff.",
  },
  {
    name: "Full-Cycle Game Development",
    serviceType: "Full-cycle Unity game development",
    description:
      "Concept-to-release Unity, Unreal, and Godot development for indie and mid-size studios.",
  },
  {
    name: "Art, Animation & VFX",
    serviceType: "Game art, animation and VFX outsourcing",
    description:
      "Standalone art, animation, and VFX production sold on its own or bundled into a full build.",
  },
  {
    name: "Porting & QA",
    serviceType: "Game porting and QA outsourcing",
    description:
      "Porting to Android and iOS, testing, and Google Play and App Store submission, backed by two Play Store accounts we manage.",
  },
];

export default function GameDevelopmentOutsourcingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <GameDevHero />
        <HomeProofStrip source="game" />
        <ServicesByProblem lane="game" source="game" />
        <HowItWorks />
        <GameDevEngagement />
        <GameDevCaseStudies />
        <HomeTestimonials source="game" />
        <CtaBand />
      </main>
      <SiteFooter />
      <JsonLd data={[organizationSchema(), ...services.map(serviceSchema)]} />
    </>
  );
}
