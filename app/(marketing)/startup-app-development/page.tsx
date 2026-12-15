import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { StartupHero } from "@/components/marketing/startup-hero";
import { StartupProcess } from "@/components/marketing/startup-process";
import { StartupServices } from "@/components/marketing/startup-services";
import { StartupEngagement } from "@/components/marketing/startup-engagement";
import { CtaBand } from "@/components/marketing/cta-band";
import { SiteFooter } from "@/components/marketing/site-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";

export function generateMetadata(): Metadata {
  return {
    title: "MVP Development Agency for Startups | Product Scope Sprints",
    description:
      "Scoped MVP development for startups with a stated price band and a real deadline. Product Scope Sprints, Dedicated Product Teams, and AI Feature Integration, priced upfront.",
    alternates: { canonical: "/startup-app-development" },
  };
}

const services = [
  {
    name: "MVP Development",
    serviceType: "MVP development agency for startups",
    description:
      "A scoped build against a fixed price band and a real deadline, not an open-ended hourly estimate.",
  },
  {
    name: "Product Scope Sprint",
    serviceType: "Product scope sprint for startups",
    description:
      "A fixed-length, paid discovery engagement that turns a rough idea into a real spec and a real estimate before you commit to a build.",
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
        <StartupProcess />
        <StartupServices />
        <StartupEngagement />
        <CtaBand lane="startup" />
      </main>
      <SiteFooter />
      <JsonLd data={[organizationSchema(), ...services.map(serviceSchema)]} />
    </>
  );
}
