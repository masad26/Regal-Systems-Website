import { Button } from "@/components/ui/button";
import { HeroEyebrow } from "@/components/marketing/hero-eyebrow";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black_40%,transparent_90%)]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--brand) 8%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--brand) 8%, transparent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {["top-7 left-7", "top-7 right-7", "bottom-7 left-7", "bottom-7 right-7"].map(
        (pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`absolute hidden h-5.5 w-5.5 border-[1.5px] border-gold/70 sm:block ${pos} ${
              pos.includes("top") ? "border-b-0" : "border-t-0"
            } ${pos.includes("left") ? "border-r-0" : "border-l-0"}`}
          />
        )
      )}

      <div className="relative mx-auto max-w-3xl px-7 text-center">
        <HeroEyebrow />

        <h1 className="mb-6 text-5xl leading-[1.06] font-bold tracking-tight text-balance sm:text-6xl animate-rise [animation-delay:300ms]">
          Your game is stuck or nearly done.{" "}
          <em className="not-italic text-brand dark:text-gold">We ship it and get it earning.</em>
        </h1>

        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-text-muted text-pretty animate-rise [animation-delay:480ms]">
          Regal Systems takes over unfinished Unity projects, adds ads and
          in-app purchases, and launches on Google Play and the App Store.
          40+ projects delivered, with a fixed quote before any work starts.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 animate-rise [animation-delay:640ms]">
          <Button href="/estimator" arrow>
            Get a free project review
          </Button>
          <Button href="/contact" variant="ghost">
            Book a call
          </Button>
        </div>

        <p className="mx-auto mt-6 max-w-md text-sm text-text-muted text-pretty animate-rise [animation-delay:760ms]">
          Tell us where your game is stuck. Within 24 hours you get a written
          fix plan and a fixed quote. No sales call needed.
        </p>
      </div>
    </section>
  );
}
