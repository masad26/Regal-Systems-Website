import type { Metadata } from "next";
import { PuzzleHeader } from "@/components/marketing/puzzle-header";
import { PuzzleHero } from "@/components/marketing/puzzle-hero";
import { PuzzleShowcase } from "@/components/marketing/puzzle-showcase";
import { PuzzleContactForm } from "@/components/marketing/puzzle-contact-form";
import { PuzzleFooter } from "@/components/marketing/puzzle-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";
import { SITE_NAME } from "@/lib/seo/constants";

const TITLE = "Mobile Puzzle Game Co-Development";
const DESCRIPTION =
  "A co-development partner for mobile puzzle games: sprint-based co-dev support, full-cycle builds, and kids' educational puzzle projects, all from one team.";
const OG_IMAGE = "/og/puzzle.png";

export function generateMetadata(): Metadata {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: "/puzzle" },
    openGraph: {
      title: "Puzzle mechanics, built right. Shipped on time.",
      description:
        "A co-development partner for mobile puzzle titles, from a single sprint to a full build.",
      url: "/puzzle",
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Regal Systems: Mobile Puzzle Game Co-Development",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Puzzle mechanics, built right. Shipped on time.",
      description:
        "A co-development partner for mobile puzzle titles, from a single sprint to a full build.",
      images: [OG_IMAGE],
    },
  };
}

export default function PuzzlePage() {
  return (
    <>
      <PuzzleHeader />
      <main id="main-content">
        <PuzzleHero />
        <PuzzleShowcase />

        <section id="contact" className="scroll-mt-20 border-t border-border py-20 sm:py-24">
          <div className="mx-auto max-w-xl px-7">
            <div className="mb-10 text-center">
              <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
                Contact
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Tell us what you&rsquo;re building
              </h2>
            </div>
            <PuzzleContactForm />
          </div>
        </section>
      </main>
      <PuzzleFooter />
      <JsonLd
        data={[
          organizationSchema(),
          serviceSchema({
            name: TITLE,
            serviceType: "Mobile puzzle game development and co-development",
            description: DESCRIPTION,
          }),
        ]}
      />
    </>
  );
}
