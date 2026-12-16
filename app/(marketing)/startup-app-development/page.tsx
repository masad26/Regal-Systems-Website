import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { StartupHero } from "@/components/marketing/startup-hero";
import { StartupProcess } from "@/components/marketing/startup-process";
import { ServicesByProblem } from "@/components/marketing/services-by-problem";
import { StartupEngagement } from "@/components/marketing/startup-engagement";
import { GameDevCaseStudies } from "@/components/marketing/game-dev-case-studies";
import { CtaBand } from "@/components/marketing/cta-band";
import { SiteFooter } from "@/components/marketing/site-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";
import { socialImageMetadata } from "@/lib/seo/social";

const title = "MVP Development Agency for Startups | Product Scope Sprints";
const description =
  "MVP development for startups at a stated price and a real deadline. Start with a free Product Scope Sprint: a written scope and fixed price within 24 hours.";

export function generateMetadata(): Metadata {
  return {
    title,
    description,
    alternates: { canonical: "/startup-app-development" },
    ...socialImageMetadata({
      path: "/startup-app-development",
      title,
      description,
      image: "/og/startup-app-development.jpg",
      alt: "MVP development for startups. A stated price and a real deadline. Free Product Scope Sprint in 24 hours.",
    }),
  };
}

const services = [
  {
    name: "MVP Development",
    serviceType: "MVP development agency for startups",
    description:
      "A scoped build at a price fixed before work starts and a real deadline, not an open-ended hourly bill.",
  },
  {
    name: "Product Scope Sprint",
    serviceType: "Product scope sprint for startups",
    description:
      "A free scope report, back within 24 hours, that turns a rough idea into a written spec and a fixed price before you commit to a build.",
  },
  {
    name: "Dedicated Product Team",
    serviceType: "Dedicated product team for startups",
    description:
      "A team that stays on after launch to iterate, scale, and ship the next release.",
  },
  {
    name: "AI Feature Integration",
    serviceType: "AI feature integration for startup products",
    description:
      "A scoped AI feature added to an existing product, not a full platform rebuild.",
  },
];

export default function StartupAppDevelopmentPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <StartupHero />
        <ServicesByProblem lane="startup" source="startup" />
        <StartupProcess />
        <StartupEngagement />
        <GameDevCaseStudies lane="startup" />
        <CtaBand lane="startup" />
      </main>
      <SiteFooter />
      <JsonLd data={[organizationSchema(), ...services.map(serviceSchema)]} />
    </>
  );
}
