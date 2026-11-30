import { Button } from "@/components/ui/button";
import {
  d1Offer,
  spotsFilled,
  spotsLeft,
  SPOTS_FILLED_MESSAGE,
  usd,
} from "@/config/d1-offer";

export function D1Hero({ pdfAvailable }: { pdfAvailable: boolean }) {
  const badge = spotsFilled()
    ? SPOTS_FILLED_MESSAGE
    : `Launch offer · ${spotsLeft()} of ${d1Offer.spotsTotal} spots left · ${usd(
        d1Offer.launchPrice,
      )} all-in`;

  return (
    <section className="relative overflow-hidden border-b border-border py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_30%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--brand) 12%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--brand) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-7">
        <p className="mb-5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase text-balance">
          For hybrid-casual and puzzle studios with a live game
        </p>

        <h1 className="mb-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl">
          The 6-Week D1 Fix
        </h1>

        <p className="mx-auto mb-5 max-w-2xl text-xl leading-snug font-semibold text-brand text-balance sm:text-2xl dark:text-gold">
          Keep the players you pay for, so more ad spend means more profit.
        </p>

        <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-text-muted text-pretty">
          We find why players leave on day one, fix it in your Unity build, and
          show you the improvement in your own player data, in 6 weeks.
        </p>

        <p className="mx-auto mb-9 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/40 bg-gold-soft px-4 py-1.5 text-sm font-semibold text-gold-text text-balance">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-gold"
          />
          {badge}
        </p>

        <div className="flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
          <Button href="#fit" arrow className="justify-center">
            Check if your game fits
          </Button>
          {pdfAvailable && (
            <Button
              href={d1Offer.pdfUrl}
              variant="ghost"
              event="d1_pdf_download"
              className="justify-center px-7 py-3.5 text-base"
            >
              Download the offer (PDF)
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
