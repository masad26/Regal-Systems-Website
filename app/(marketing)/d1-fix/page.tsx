import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { D1Header } from "@/components/marketing/d1-header";
import { D1Hero } from "@/components/marketing/d1-hero";
import { D1FitCards } from "@/components/marketing/d1-fit-cards";
import { D1Outcome } from "@/components/marketing/d1-outcome";
import { D1Steps } from "@/components/marketing/d1-steps";
import { D1Timeline } from "@/components/marketing/d1-timeline";
import { D1Effort } from "@/components/marketing/d1-effort";
import { D1Pricing } from "@/components/marketing/d1-pricing";
import { D1Bonuses } from "@/components/marketing/d1-bonuses";
import { D1Guarantee } from "@/components/marketing/d1-guarantee";
import { D1WhyNow } from "@/components/marketing/d1-why-now";
import { D1FitForm } from "@/components/marketing/d1-fit-form";
import { D1Footer } from "@/components/marketing/d1-footer";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { serviceSchema } from "@/lib/seo/service";
import { SITE_NAME } from "@/lib/seo/constants";
import { bonusesActive, d1Offer, spotsFilled } from "@/config/d1-offer";
import { D1FounderVideo } from "@/components/marketing/d1-founder-video";
import { D1SampleAuditVideo } from "@/components/marketing/d1-sample-audit-video";

const TITLE =
  "The 6-Week D1 Fix | Day-One Retention for Puzzle & Hybrid-Casual Games | Regal Systems";
const DESCRIPTION =
  "We find why players leave your puzzle game on day one, fix it in your Unity build, and show you the improvement in your own player data, in 6 weeks. Launch price for 5 studios.";
// Reuses the puzzle page's social image until a D1-specific one exists.
const OG_IMAGE = "/og/puzzle.png";

export function generateMetadata(): Metadata {
  return {
    // `absolute`: the brief's title already ends with "| Regal Systems".
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: "/d1-fix" },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: "/d1-fix",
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

export default function D1FixPage() {
  // PDF links appear only once the file is actually in public/.
  const pdfAvailable = existsSync(
    path.join(process.cwd(), "public", d1Offer.pdfUrl),
  );

  return (
    <>
      <D1Header />
      <main id="main-content">
        <D1Hero pdfAvailable={pdfAvailable} />
        <D1FitCards />
        <D1Outcome />
        <D1Steps />
        {d1Offer.teardownYoutubeId && <D1SampleAuditVideo />}
        <D1Timeline />
        <D1Effort />
        <D1Pricing pdfAvailable={pdfAvailable} />
        {bonusesActive() && <D1Bonuses />}
        <D1Guarantee />
        <D1WhyNow />
        {d1Offer.founderVideoUrl && bonusesActive() && !spotsFilled() && (
          <D1FounderVideo />
        )}

        <section
          id="fit"
          aria-labelledby="fit-heading"
          className="scroll-mt-20 border-t border-border bg-surface-sunken py-16 sm:py-24"
        >
          <div className="mx-auto max-w-2xl px-4 sm:px-7">
            <div className="mb-10 text-center">
              <h2
                id="fit-heading"
                className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
              >
                Check if your game fits
              </h2>
              <p className="text-lg leading-relaxed text-text-muted text-pretty">
                Send us your game and your day-1 retention. We&rsquo;ll reply
                within one business day and tell you honestly whether the
                6-Week D1 Fix fits.
              </p>
            </div>

            <div className="rounded-md border border-border bg-bg p-5 shadow-sm sm:p-8">
              <D1FitForm />
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 text-center">
              <p className="text-text-muted">
                Prefer email?{" "}
                <a
                  href={`mailto:${d1Offer.contactEmail}`}
                  className="font-semibold break-all text-brand underline underline-offset-4 dark:text-gold"
                >
                  {d1Offer.contactEmail}
                </a>
              </p>
              {d1Offer.bookingUrl && (
                <a
                  href={d1Offer.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="d1_booking_click"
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
      <JsonLd
        data={[
          organizationSchema(),
          serviceSchema({
            name: "The 6-Week D1 Fix",
            serviceType: "Day-one retention improvement for mobile puzzle and hybrid-casual games",
            description: DESCRIPTION,
          }),
        ]}
      />
    </>
  );
}
