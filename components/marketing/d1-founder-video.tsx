import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { d1Offer } from "@/config/d1-offer";

export function D1FounderVideo() {
  return (
    <section
      aria-labelledby="founder-video"
      className="border-t border-border bg-bg py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-7">
        <D1SectionHeading
          id="founder-video"
          eyebrow="From the founder"
          title="The offer in 100 seconds"
          intro="Muhammad Asad Ali, CEO of Regal Systems, on what we fix, how we prove it, and who it fits."
        />
        <div className="overflow-hidden rounded-md border border-border bg-black shadow-lg">
          <video
            className="aspect-video h-auto w-full"
            src={d1Offer.founderVideoUrl}
            poster={d1Offer.founderVideoPoster}
            controls
            playsInline
            preload="none"
            data-event="d1_founder_video"
          >
            Your browser doesn&rsquo;t support embedded video.
          </video>
        </div>
      </div>
    </section>
  );
}
