import { Button } from "@/components/ui/button";
import { bookCallHref } from "@/config/contact";

export function GameDevHero() {
  return (
    <section className="relative overflow-hidden border-b border-border py-20 sm:py-24">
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
          Game Development Outsourcing
        </span>

        <h1 className="mb-6 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
          Unity development that slots into your pipeline,{" "}
          <em className="not-italic text-brand dark:text-gold">not over it.</em>
        </h1>

        <p className="mx-auto mb-4 max-w-xl text-lg leading-relaxed text-text-muted text-pretty">
          From a single co-development sprint to a full Unity build, we plug
          into your team without diluting your creative control. Priced
          upfront, proven since 2018.
        </p>

        <p className="mx-auto mb-10 max-w-xl text-sm text-text-faint">
          Also available for Unreal Engine and Godot projects.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Button href="/estimator" arrow>
            Get a scoped estimate
          </Button>
          <Button href={bookCallHref} variant="ghost" event="game_hero_call_click">
            Book a call
          </Button>
        </div>
      </div>
    </section>
  );
}
