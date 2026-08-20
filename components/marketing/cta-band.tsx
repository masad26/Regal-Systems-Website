import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section
      id="estimator"
      className="relative overflow-hidden bg-brand py-24 text-center text-brand-ink"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--gold) 25%, transparent) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-lg px-7">
        <p className="mb-4.5 font-mono text-xs tracking-[0.14em] text-brand-ink uppercase">
          Coding your ideas
        </p>
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          See your number before you book a call
        </h2>
        <p className="mb-9 text-brand-ink/75">
          Three questions, one estimate. Then decide whether it&rsquo;s worth
          a conversation.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Button href="/estimator" arrow>
            Start your estimate
          </Button>
          <Button href="/contact" variant="ghost-invert">
            Book a call instead
          </Button>
        </div>
      </div>
    </section>
  );
}
