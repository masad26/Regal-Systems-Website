import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { YouTubeLite } from "@/components/marketing/youtube-lite";
import { d1Offer } from "@/config/d1-offer";

export function D1SampleAuditVideo() {
  return (
    <section aria-labelledby="sample-audit" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-7">
        <D1SectionHeading
          id="sample-audit"
          eyebrow="Step 1, in practice"
          title="See a sample audit"
          intro="Three of the eight checks, run on a top-grossing puzzle game. Your audit covers all eight, on your own game."
        />
        <div className="overflow-hidden rounded-md border border-border bg-black shadow-lg">
          <YouTubeLite
            id={d1Offer.teardownYoutubeId}
            title="I Audited the Top-Grossing Puzzle Game: 3 Day-One Checks"
            poster={d1Offer.teardownPoster}
            event="d1_sample_audit_video"
          />
        </div>
      </div>
    </section>
  );
}
