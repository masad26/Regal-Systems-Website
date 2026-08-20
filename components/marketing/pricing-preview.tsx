import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "How much does an MVP cost?",
    a: "A stated band, not a range you have to negotiate for. Published on /pricing, tied to scope you choose upfront.",
  },
  {
    q: "What's included in a Scope Sprint?",
    a: "A free, fixed-length discovery engagement that ends in a detailed report within 24 hours: the low-commitment first step, not a sales pitch.",
  },
  {
    q: "Do you work hourly or fixed-fee?",
    a: "Both, by service line: co-dev support runs hourly, MVP builds run fixed-fee. Stated plainly, either way.",
  },
];

export function PricingPreview() {
  return (
    <section id="pricing" className="bg-surface-sunken py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            No &ldquo;request a quote&rdquo; games
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Every question a competitor won&rsquo;t answer, answered
          </h2>
          <p className="text-text-muted text-pretty">
            Most studios in this space make you book a call to learn what
            things cost. Ours is a page, not a phone call.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-md border border-border bg-surface p-6 shadow-sm"
            >
              <p className="mb-2.5 text-[0.96rem] font-semibold">
                <span className="font-mono font-bold text-gold-text">Q. </span>
                {f.q}
              </p>
              <p className="text-[0.86rem] leading-relaxed text-text-muted">
                {f.a}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/pricing" variant="ghost" arrow>
            See full pricing
          </Button>
        </div>
      </div>
    </section>
  );
}
