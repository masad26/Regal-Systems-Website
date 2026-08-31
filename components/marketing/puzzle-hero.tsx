import { Button } from "@/components/ui/button";

export function PuzzleHero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden border-b border-border py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_30%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--brand) 12%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--brand) 12%, transparent) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-7 text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-brand-ink uppercase">
          Mobile Puzzle Games
        </span>

        <h1 className="mb-6 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
          Puzzle mechanics, built right.{" "}
          <em className="not-italic text-brand dark:text-gold">
            Shipped on time.
          </em>
        </h1>

        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-text-muted text-pretty">
          A co-development partner for mobile puzzle titles: slot into your
          team for a sprint, take on a full build, or bring a kids&rsquo;
          puzzle concept to life. One partner, whichever stage you&rsquo;re
          at.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Button href="#contact" arrow>
            Start the conversation
          </Button>
        </div>
      </div>
    </section>
  );
}
