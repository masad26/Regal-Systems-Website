import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { GameDevHero } from "@/components/marketing/game-dev-hero";
import { GameDevStats } from "@/components/marketing/game-dev-stats";
import { GameDevServices } from "@/components/marketing/game-dev-services";
import { GameDevEngagement } from "@/components/marketing/game-dev-engagement";
import { GameDevCaseStudies } from "@/components/marketing/game-dev-case-studies";
import { CtaBand } from "@/components/marketing/cta-band";
import { SiteFooter } from "@/components/marketing/site-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";

export function generateMetadata(): Metadata {
  return {
    title: "Unity Game Development Outsourcing for Indie Studios",
    description:
      "Unity game co-development, full-cycle builds, art/VFX, and porting & QA for indie studios. Top Rated Upwork agency delivering since 2018.",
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
      "Cross-platform porting and certification backed by two actively managed Play Store accounts.",
  },
];

export default function GameDevelopmentOutsourcingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <GameDevHero />
        <GameDevStats />
        <GameDevServices />
        <GameDevEngagement />
        <GameDevCaseStudies />
        <CtaBand />
      </main>
      <SiteFooter />
      <JsonLd data={[organizationSchema(), ...services.map(serviceSchema)]} />
    </>
  );
}
