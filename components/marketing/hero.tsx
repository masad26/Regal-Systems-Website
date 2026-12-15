import Image from "next/image";
import { Button } from "@/components/ui/button";
import { HeroEyebrow } from "@/components/marketing/hero-eyebrow";
import { shippedGames, trackRecord } from "@/content/shipped-games";
import { testimonials } from "@/content/testimonials";
import { bookCallHref } from "@/config/contact";

// Navy hero: the promise on the left, a floating wall of games we actually
// shipped on the right. Badge figures come from content/shipped-games.ts so
// they always match the proof strip.

const wall = shippedGames.slice(0, 9);
const [downloads, liveGames] = trackRecord;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-white">
      {/* Atmosphere: soft gold and navy glows over a faint grid. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_80%_70%_at_60%_30%,black_30%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 h-[640px] w-[640px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--gold-bright) 30%, transparent), transparent 65%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-60 -left-40 -z-10 h-[560px] w-[560px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--navy) 90%, white 10%), transparent 70%)" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-7 py-16 sm:py-20 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:py-20">
        <div className="text-center lg:text-left">
          <HeroEyebrow />

          <h1 className="mb-6 text-[2.6rem] leading-[1.04] font-bold tracking-tight text-balance sm:text-6xl animate-rise [animation-delay:300ms]">
            Your game is stuck or nearly done.{" "}
            <em className="relative not-italic text-gold-bright">
              We ship it and get it earning.
            </em>
          </h1>

          <p className="mx-auto mb-9 max-w-xl text-lg leading-relaxed text-white/75 text-pretty lg:mx-0 animate-rise [animation-delay:480ms]">
            Regal Systems takes over unfinished Unity projects, adds ads and
            in-app purchases, and launches on Google Play and the App Store.
            40+ projects delivered, with a fixed quote before any work starts.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 lg:justify-start animate-rise [animation-delay:640ms]">
            <Button href="/estimator" variant="gold-bright" arrow event="hero_review_click">
              Get a free project review
            </Button>
            <Button href={bookCallHref} variant="ghost-navy" event="hero_call_click">
              Book a call
            </Button>
          </div>

          <p className="mx-auto mt-5 max-w-md text-sm text-white/60 text-pretty lg:mx-0 animate-rise [animation-delay:760ms]">
            Tell us where your game is stuck. Within 24 hours you get a written
            fix plan and a fixed quote. No sales call needed.
          </p>

          <div className="mt-9 flex items-center justify-center gap-3.5 lg:justify-start animate-rise [animation-delay:900ms]">
            <div className="flex -space-x-2.5">
              {testimonials.map((t) => (
                <Image
                  key={t.slug}
                  src={t.photo}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border-2 border-navy-deep object-cover"
                />
              ))}
            </div>
            <p className="text-left text-[0.8rem] leading-snug text-white/70">
              <span className="font-semibold text-white">Trusted by studios and founders</span>
              <br />
              Top Rated agency on Upwork
            </p>
          </div>
        </div>

        {/* Game wall: decorative, the same games are listed with names in the proof strip. */}
        <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-[460px] sm:block">
          <div className="[perspective:1200px]">
            <div className="grid grid-cols-3 gap-4 [transform:rotateX(14deg)_rotateY(-16deg)_rotateZ(4deg)] [transform-style:preserve-3d]">
              {wall.map((g, i) => (
                <div
                  key={g.icon}
                  className="animate-float"
                  style={{ animationDelay: `${(i % 3) * -1.6 - Math.floor(i / 3) * 0.9}s` }}
                >
                  <div
                    className={`overflow-hidden rounded-[24%] shadow-[0_18px_40px_-12px_rgb(0_0_0/0.6)] ring-1 ring-white/15 transition-transform duration-300 ${
                      i === 4 ? "scale-110 ring-2 ring-gold-bright/70" : ""
                    }`}
                  >
                    <Image
                      src={g.icon}
                      alt=""
                      width={140}
                      height={140}
                      sizes="140px"
                      priority={i < 3}
                      className="aspect-square h-auto w-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute -top-12 -left-14 rounded-xl border border-white/15 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-md animate-float [animation-delay:-2s]">
            <p className="font-mono text-2xl font-bold text-gold-bright">{downloads.value}</p>
            <p className="text-[0.72rem] text-white/80">downloads across our games</p>
          </div>
          <div className="absolute -right-4 -bottom-6 flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 shadow-xl backdrop-blur-md animate-float [animation-delay:-4s]">
            <span className="h-2.5 w-2.5 rounded-full bg-gold-bright animate-glow-pulse" />
            <p className="text-[0.78rem] leading-snug text-white/85">
              <span className="font-mono text-base font-bold text-white">{liveGames.value}</span> games live
              <br />
              on Google Play
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
