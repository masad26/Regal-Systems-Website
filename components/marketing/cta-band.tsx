import { WinterScene } from "@/components/marketing/winter";
import { Button } from "@/components/ui/button";
import { contactEmail, bookingUrl } from "@/config/contact";

// Closing call to action, shared by the homepage, lane pages, pricing and
// case studies. One main action (the free review) plus two lighter ways in for
// people who aren't ready: a single emailed question, or a 30-minute call.
// The startup lane page passes lane="startup" so it doesn't talk about games.

const copy = {
  game: {
    heading: "Send us your game. Get a fix plan in 24 hours.",
    body: "Tell us where it's stuck. You get a written fix plan and a fixed quote, free.",
    button: "Get a free project review",
    href: "/estimator",
  },
  startup: {
    heading: "Send us your idea. Get a scope report in 24 hours.",
    body: "Tell us what you want to build. You get a written scope, plan and fixed price, free.",
    button: "Get a free scope report",
    href: "/estimator?offer=first-version",
  },
};

const promises = ["Free", "Within 24 hours", "No sales call", "NDA on request"];

export function CtaBand({ lane = "game" }: { lane?: "game" | "startup" }) {
  const c = copy[lane];
  const email = contactEmail;
  const booking = bookingUrl;

  return (
    <section
      aria-labelledby="cta-band-heading"
      className="relative isolate overflow-hidden bg-navy-deep py-24 text-white"
    >
      <WinterScene snow ground="#0c0f1e" />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--gold) 25%, transparent) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-7 text-center">
        <p className="mb-4.5 font-mono text-xs tracking-[0.14em] text-gold-bright uppercase">
          Coding your ideas
        </p>
        <h2
          id="cta-band-heading"
          className="mx-auto mb-4 max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl"
        >
          {c.heading}
        </h2>
        <p className="mx-auto mb-8 max-w-lg text-white/75 text-pretty">{c.body}</p>

        <Button href={c.href} variant="gold-bright" arrow event="cta_band_review_click">
          {c.button}
        </Button>

        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.8rem] text-white/75">
          {promises.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="text-gold-bright">✓</span>
              {p}
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 max-w-2xl border-t border-white/15 pt-8">
          <p className="mb-5 text-sm font-semibold text-white/85">Not ready for that yet?</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={`mailto:${email}?subject=${encodeURIComponent("A quick question")}`}
              data-event="cta_band_email_click"
              className="group rounded-md border border-white/20 bg-white/5 px-5 py-4 text-left transition-colors hover:border-gold-bright/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
            >
              <span className="block text-[0.95rem] font-semibold">Ask one quick question</span>
              <span className="mt-0.5 block text-[0.8rem] text-white/70">
                Email {email}. No forms.
              </span>
            </a>
            {booking && (
              <a
                href={booking}
                target="_blank"
                rel="noopener noreferrer"
                data-event="cta_band_call_click"
                className="group rounded-md border border-white/20 bg-white/5 px-5 py-4 text-left transition-colors hover:border-gold-bright/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
              >
                <span className="block text-[0.95rem] font-semibold">
                  Rather talk it through?
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="mt-0.5 block text-[0.8rem] text-white/70">
                  Book a 30-minute call at a time that suits you.
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
