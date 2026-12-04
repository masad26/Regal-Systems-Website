import type { Metadata } from "next";
import { AuditHeader } from "@/components/marketing/audit-header";
import { AuditHero } from "@/components/marketing/audit-hero";
import { AuditProofStrip } from "@/components/marketing/audit-proof-strip";
import { AuditCaseStudy } from "@/components/marketing/audit-case-study";
import { D1FitCards } from "@/components/marketing/d1-fit-cards";
import { AuditCost } from "@/components/marketing/audit-cost";
import { AuditChecks } from "@/components/marketing/audit-checks";
import { AuditAccess } from "@/components/marketing/audit-access";
import { AuditOffer } from "@/components/marketing/audit-offer";
import { AuditGuarantee } from "@/components/marketing/audit-guarantee";
import { AuditAfter } from "@/components/marketing/audit-after";
import { AuditFaq } from "@/components/marketing/audit-faq";
import { Button } from "@/components/ui/button";
import { AuditForm } from "@/components/marketing/audit-form";
import { D1Footer } from "@/components/marketing/d1-footer";
import { GoogleAdsTag } from "@/components/analytics/google-ads-tag";
import { SectionViewTracker } from "@/components/analytics/section-view-tracker";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";
import { SITE_NAME } from "@/lib/seo/constants";
import { faqPageSchema } from "@/lib/seo/faq";
import { auditFaqs, auditFitFor } from "@/content/d1-audit";
import { auditOffer } from "@/config/d1-audit";

const TITLE =
  "D1 Retention Audit | Why Players Leave Your Puzzle Game on Day One | Regal Systems";
// Shown under the image when the link is shared. TITLE keeps "audit" for search.
const SHARE_TITLE = "Why Players Quit Your Game on Day One, and What to Fix First";
const DESCRIPTION =
  "In 7 days, we'll show you why players quit your puzzle or hybrid-casual game on day one and what to fix first. $500, money back if you're not happy.";
const OG_IMAGE = "/og/d1-audit.png";

export function generateMetadata(): Metadata {
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: "/d1-audit" },
    openGraph: {
      title: SHARE_TITLE,
      description: DESCRIPTION,
      url: "/d1-audit",
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Find out why players quit your game on day one. The D1 Retention Diagnosis by Regal Systems." }],
    },
    twitter: {
      card: "summary_large_image",
      title: SHARE_TITLE,
      description: DESCRIPTION,
      images: [OG_IMAGE],
    },
  };
}

export default function D1AuditPage() {
  return (
    <>
      <AuditHeader />
      <main id="main-content">
        <AuditHero />
        <AuditProofStrip />
        <AuditCaseStudy />
        <D1FitCards goodFit={auditFitFor} />
        <AuditCost />
        <AuditChecks />
        <AuditOffer />
        <AuditAccess />
        <AuditGuarantee />
        <AuditAfter />
        <AuditFaq />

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
                Find out why players leave your game
              </h2>
              <p className="text-lg leading-relaxed text-text-muted text-pretty">
                Send us your game and we&rsquo;ll reply within one business
                day. We&rsquo;ll tell you honestly whether we can help. If
                we can, we&rsquo;ll send the NDA and next steps.
              </p>
              <Button href="#audit-name" arrow event="audit_form_cta" className="mt-7 justify-center">
                Send us your game
              </Button>
            </div>

            <div className="rounded-md border border-border bg-surface-sunken p-5 shadow-sm sm:p-8">
              <AuditForm />
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 text-center">
              {auditOffer.bookingUrl && (
                <p className="text-text-muted">
                  Prefer to talk?{" "}
                  <a
                    href={auditOffer.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-event="audit_booking_click"
                    className="font-semibold text-brand underline underline-offset-4 dark:text-gold"
                  >
                    Book 30 minutes
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              )}
              <p className="text-text-muted">
                Prefer email?{" "}
                <a
                  href={`mailto:${auditOffer.contactEmail}`}
                  className="font-semibold break-all text-brand underline underline-offset-4 dark:text-gold"
                >
                  {auditOffer.contactEmail}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <D1Footer />
      <GoogleAdsTag />
      <SectionViewTracker event="audit_section_viewed" />
      <JsonLd
        data={[
          organizationSchema(),
          serviceSchema({
            name: "D1 Retention Diagnosis",
            serviceType: "Day-one retention audit for mobile puzzle and hybrid-casual games",
            description: DESCRIPTION,
          }),
          faqPageSchema(auditFaqs),
        ]}
      />
    </>
  );
}
