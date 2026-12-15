import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "How much will it cost to fix my game?",
    a: "Every game is stuck in its own way, so we look first. Send it in and within 24 hours you get a written fix plan and a fixed quote, free.",
  },
  {
    q: "Do you work hourly or fixed-fee?",
    a: "Both. Ongoing support runs a flat $30/hour. Fixed-scope work runs a fixed fee, agreed before we start.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes. Ask for one in the review form and we sign it before you share any code or builds.",
  },
];

export function PricingPreview() {
  return (
    <section id="pricing" className="bg-surface-sunken py-24">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
            Straight answers
          </p>
          <h2 className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            What it costs, and how we get to the number
          </h2>
          <p className="text-text-muted text-pretty">
            Most studios make you book a call before they talk numbers. We
            review your project first and give you a fixed quote in writing.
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
