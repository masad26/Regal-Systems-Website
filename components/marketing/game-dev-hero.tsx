import { WinterScene } from "@/components/marketing/winter";
import { Button } from "@/components/ui/button";
import { bookCallHref } from "@/config/contact";

// Game lane hero. Same navy look and main action as the homepage hero (a free
// project review), but the H1 keeps the lane's search phrase
// ("Unity game development outsourcing") so the page ranks on its own.

export function GameDevHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      <WinterScene lights snow ground="var(--bg)" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_20%,black_30%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-48 left-1/2 -z-10 h-[620px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(ellipse, color-mix(in srgb, var(--gold-bright) 24%, transparent), transparent 68%)" }}
      />

      <div className="mx-auto max-w-3xl px-7 py-20 text-center sm:py-24">
        <p className="mb-6 font-mono text-xs font-semibold tracking-[0.14em] text-gold-bright uppercase animate-rise [animation-delay:100ms]">
          Game development outsourcing
        </p>

        <h1 className="mb-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-[3.4rem] animate-rise [animation-delay:250ms]">
          Unity game development outsourcing.{" "}
          <em className="not-italic text-gold-bright">
            We finish it, ship it and get it earning.
          </em>
        </h1>

        <p className="mx-auto mb-4 max-w-xl text-lg leading-relaxed text-white/75 text-pretty animate-rise [animation-delay:400ms]">
          Bring the game as it is: stuck halfway, finished but not earning, or
          ready but not in the stores. We slot into your team or take on the
          whole build, and you keep the code and the credit.
        </p>

        <p className="mx-auto mb-9 max-w-xl text-sm text-white/55 animate-rise [animation-delay:480ms]">
          Unity first. Unreal Engine and Godot projects too.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 animate-rise [animation-delay:600ms]">
          <Button href="/estimator" variant="gold-bright" arrow event="game_hero_review_click">
            Get a free project review
          </Button>
          <Button href={bookCallHref} variant="ghost-navy" event="game_hero_call_click">
            Book a call
          </Button>
        </div>

        <p className="mx-auto mt-5 max-w-md text-sm text-white/60 text-pretty animate-rise [animation-delay:720ms]">
          Tell us where your game is stuck. Within 24 hours you get a written
          fix plan and a fixed quote. No sales call needed.
        </p>
      </div>
    </section>
  );
}
