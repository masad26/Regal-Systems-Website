import type { Metadata } from "next";
import { AuditHeader } from "@/components/marketing/audit-header";
import { AuditHero } from "@/components/marketing/audit-hero";
import { AuditProofStrip } from "@/components/marketing/audit-proof-strip";
import { D1FitCards } from "@/components/marketing/d1-fit-cards";
import { AuditCost } from "@/components/marketing/audit-cost";
import { AuditChecks } from "@/components/marketing/audit-checks";
import { AuditAccess } from "@/components/marketing/audit-access";
import { AuditOffer } from "@/components/marketing/audit-offer";
import { AuditForm } from "@/components/marketing/audit-form";
import { D1Footer } from "@/components/marketing/d1-footer";
import { SectionViewTracker } from "@/components/analytics/section-view-tracker";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";
import { SITE_NAME } from "@/lib/seo/constants";
import { auditOffer, capacityFull } from "@/config/d1-audit";

// Re-render hourly so the monthly capacity line follows the calendar without
// a deploy (see config/d1-audit.ts).
export const revalidate = 3600;

const TITLE =
  "D1 Retention Audit | Why Players Leave Your Puzzle Game on Day One | Regal Systems";
const DESCRIPTION =
  "We check your puzzle or hybrid-casual game against the 8 most common day-one leaks, benchmark it against the top 5 games in your subgenre, and give you a ranked fix list in one week. $500, money back if you're not happy.";
// Reuses the puzzle page's social image until an audit-specific one exists.
const OG_IMAGE = "/og/puzzle.png";

export function generateMetadata(): Metadata {
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: "/d1-audit" },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: "/d1-audit",
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Regal Systems" }],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: [OG_IMAGE],
    },
  };
}

export default function D1AuditPage() {
  const full = capacityFull();

  return (
    <>
      <AuditHeader />
      <main id="main-content">
        <AuditHero />
        <AuditProofStrip />
        <D1FitCards />
        <AuditCost />
        <AuditChecks />
        <AuditAccess />
        <AuditOffer />

        <section
          id="fit"
          aria-labelledby="fit-heading"
          className="scroll-mt-20 border-t border-border py-16 sm:py-24"
        >
          <div className="mx-auto max-w-2xl px-4 sm:px-7">
            <div className="mb-10 text-center">
              <h2
                id="fit-heading"
                className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
              >
                Request your audit
              </h2>
              <p className="text-lg leading-relaxed text-text-muted text-pretty">
                {full
                  ? "This month's audits are booked. Send us your game and we'll reserve you a spot next month."
                  : "Send us your game and your day-1 retention."}{" "}
                We&rsquo;ll reply within one business day, tell you honestly
                whether the audit fits, and if it does, send the NDA and next
                steps.
              </p>
            </div>

            <div className="rounded-md border border-border bg-surface-sunken p-5 shadow-sm sm:p-8">
              <AuditForm />
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 text-center">
              <p className="text-text-muted">
                Prefer email?{" "}
                <a
                  href={`mailto:${auditOffer.contactEmail}`}
                  className="font-semibold break-all text-brand underline underline-offset-4 dark:text-gold"
                >
                  {auditOffer.contactEmail}
                </a>
              </p>
              {auditOffer.bookingUrl && (
                <a
                  href={auditOffer.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="audit_booking_click"
                  className="inline-flex items-center gap-2 rounded-[3px] border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Book a 20-minute call
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
      <D1Footer />
      <SectionViewTracker event="audit_section_viewed" />
      <JsonLd
        data={[
          organizationSchema(),
          serviceSchema({
            name: "D1 Retention Audit",
            serviceType: "Day-one retention audit for mobile puzzle and hybrid-casual games",
            description: DESCRIPTION,
          }),
        ]}
      />
    </>
  );
}
