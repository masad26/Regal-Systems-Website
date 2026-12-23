import { WinterScene } from "@/components/marketing/winter";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProblemIcon } from "@/components/marketing/problem-icon";
import { CaseStudyCard } from "@/components/marketing/case-study-card";
import { getCaseStudyBySlug } from "@/content/case-studies";
import { contactEmail } from "@/config/contact";
import {
  laneBase,
  offerGuarantee,
  offerReviewHref,
  type ProblemOffer,
} from "@/content/problem-offers";

// One problem → one offer page. Sections follow the order of a Hormozi offer:
// pain, dream outcome and free first step (hero), symptoms and the cost of
// waiting, the value equation, the steps with what each costs, every worry
// with its fix, the stack + bonuses + guarantee, proof, then the close.

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-4 w-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

function Eyebrow({ children, onNavy = false }: { children: React.ReactNode; onNavy?: boolean }) {
  return (
    <p className={`mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] uppercase ${onNavy ? "text-gold-bright" : "text-gold-text"}`}>
      {children}
    </p>
  );
}

export function ProblemOfferPage({ offer }: { offer: ProblemOffer }) {
  const lane = laneBase[offer.lane];
  const reviewHref = offerReviewHref(offer);
  const proof = offer.proof.map(getCaseStudyBySlug).filter((c) => c !== undefined);
  const ev = (name: string) => `offer_${offer.key}_${name}`;

  const valueTiles = [
    { label: "What you get", text: offer.value.dream },
    { label: "Why it will work", text: offer.value.proof },
    { label: "How fast", text: offer.value.speed },
    { label: "How little you do", text: offer.value.effort },
  ];

  return (
    <>
      {/* ── Hero: pain, dream outcome, the free first step ─────────────── */}
      <section className="relative isolate overflow-hidden bg-navy-deep pt-10 pb-20 text-white sm:pb-24">
        <WinterScene lights snow ground="var(--bg)" />
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 h-[560px] w-[560px] rounded-full bg-gold-bright/15 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-60 -left-40 -z-10 h-[520px] w-[520px] rounded-full bg-navy blur-3xl" />

        <div className="mx-auto max-w-6xl px-7">
          <nav aria-label="Breadcrumb" className="mb-10 text-[0.8rem] text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={lane.path} className="hover:text-white">{lane.name}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/90">{offer.shortName}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-1.5 text-sm text-white/85">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-bright/15 text-gold-bright">
                  <ProblemIcon name={offer.key} className="h-4.5 w-4.5" />
                </span>
                “{offer.pain}”
              </p>
              <h1 className="mb-5 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
                {offer.headline}
              </h1>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/75 text-pretty">
                {offer.subhead}
              </p>
              <div className="mb-8 flex flex-wrap gap-3">
                <Button href={reviewHref} variant="gold-bright" arrow event={ev("hero_cta")}>
                  Get my {offer.entry.name.replace(/^Free /, "free ")}
                </Button>
                <Button href="#steps" variant="ghost-navy" event={ev("hero_steps")}>
                  See the 4 steps
                </Button>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
                {["Free first step", "Back within 24 hours", "NDA on request", "No sales call"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="text-gold-bright" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* The "ticket": what the free first step contains. */}
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-3xl bg-gold-bright/10 blur-2xl" />
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-7 shadow-2xl backdrop-blur-sm sm:p-8">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-1 font-mono text-[0.7rem] font-semibold tracking-[0.1em] text-white/60 uppercase">
                      Your first step
                    </p>
                    <p className="text-xl font-bold tracking-tight">{offer.entry.name}</p>
                  </div>
                  <span className="rounded-md bg-gold-bright px-3 py-1.5 font-mono text-sm font-bold text-gold-bright-ink">
                    $0
                  </span>
                </div>
                <p className="mb-2 text-[0.8rem] font-semibold text-white/60">You send</p>
                <p className="mb-5 text-[0.95rem] text-white/85">{offer.entry.send}</p>
                <p className="mb-3 text-[0.8rem] font-semibold text-white/60">Within 24 hours you get</p>
                <ul className="mb-6 flex flex-col gap-2.5">
                  {offer.entry.get.map((g) => (
                    <li key={g} className="flex gap-2.5 text-[0.95rem] leading-snug text-white/90">
                      <Check className="mt-0.5 text-gold-bright" />
                      {g}
                    </li>
                  ))}
                </ul>
                <p className="border-t border-dashed border-white/20 pt-4 text-sm text-white/65">
                  Yours to keep, even if you never hire us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sound familiar? ─────────────────────────────────────────────── */}
      <section aria-labelledby="symptoms-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-7">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <Eyebrow>Sound familiar?</Eyebrow>
            <h2 id="symptoms-heading" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              If this is <span className="hl">where you are</span>, this page is for you
            </h2>
          </div>
          <ul className="mb-10 grid gap-4 sm:grid-cols-2">
            {offer.symptoms.map((s) => (
              <li key={s} className="reveal flex gap-4 rounded-md border border-border bg-surface p-6">
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft font-mono text-sm font-bold text-brand">
                  !
                </span>
                <p className="leading-relaxed">{s}</p>
              </li>
            ))}
          </ul>
          <p className="reveal mx-auto max-w-3xl rounded-md border-l-4 border-gold bg-gold-soft px-6 py-5 leading-relaxed text-text">
            <strong className="font-semibold">What waiting costs: </strong>
            {offer.costOfWaiting}
          </p>
        </div>
      </section>

      {/* ── Value equation ──────────────────────────────────────────────── */}
      <section aria-labelledby="value-heading" className="border-y border-border bg-surface-sunken py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-7">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow>Why this works</Eyebrow>
            <h2 id="value-heading" className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              More of what you want, <span className="hl">sooner</span>, with less effort and less risk
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valueTiles.map((t, i) => (
              <li key={t.label} className="reveal relative overflow-hidden rounded-md border border-border bg-surface p-7 transition-all duration-200 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--gold)_55%,transparent)]">
                <span aria-hidden="true" className="absolute -top-3 -right-1 font-mono text-7xl font-bold text-gold/10">
                  {i + 1}
                </span>
                <p className="mb-3 font-mono text-[0.7rem] font-semibold tracking-[0.1em] text-gold-text uppercase">
                  {t.label}
                </p>
                <p className="leading-relaxed">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The steps ───────────────────────────────────────────────────── */}
      <section id="steps" aria-labelledby="steps-heading" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-7">
          <div className="mx-auto mb-14 max-w-xl text-center">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="steps-heading" className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Four steps. <span className="hl">The first two are free.</span>
            </h2>
            <p className="text-text-muted text-pretty">
              You see the plan and the price before you spend anything. Stop after step two and it cost you nothing.
            </p>
          </div>

          <ol className="relative flex flex-col gap-6 before:absolute before:top-4 before:bottom-4 before:left-[1.2rem] before:w-px before:bg-gradient-to-b before:from-gold before:via-border before:to-border sm:before:left-[1.45rem]">
            {offer.steps.map((s, i) => {
              const free = s.cost === "Free";
              return (
                <li key={s.title} className="reveal relative flex gap-5 sm:gap-7">
                  <span className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold sm:h-12 sm:w-12 ${free ? "bg-gold-cta text-gold-cta-ink shadow-[0_0_24px_-4px_color-mix(in_srgb,var(--gold-cta)_70%,transparent)]" : "border border-border bg-surface text-text"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 rounded-md border border-border bg-surface p-6 sm:p-7">
                    <h3 className="mb-2 text-lg font-bold tracking-tight">{s.title}</h3>
                    <p className="mb-5 leading-relaxed text-text-muted">{s.body}</p>
                    <dl className="grid gap-3 border-t border-border pt-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="mb-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-text-faint uppercase">You do</dt>
                        <dd className="font-semibold">{s.youDo}</dd>
                      </div>
                      <div>
                        <dt className="mb-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-text-faint uppercase">It costs</dt>
                        <dd>
                          {free ? (
                            <span className="rounded-full bg-gold-soft px-2.5 py-0.5 font-mono text-[0.8rem] font-bold text-gold-text">Free</span>
                          ) : (
                            <span className="font-mono text-[0.85rem] text-gold-text">{s.cost}</span>
                          )}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── Every worry, answered ───────────────────────────────────────── */}
      <section aria-labelledby="worries-heading" className="border-t border-border bg-surface-sunken py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-7">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <Eyebrow>What stops people</Eyebrow>
            <h2 id="worries-heading" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Every worry, and <span className="hl">how we remove it</span>
            </h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {offer.obstacles.map((o) => (
              <li key={o.worry} className="reveal rounded-md border border-border bg-surface p-6">
                <p className="mb-3 font-semibold text-text-muted">“{o.worry}”</p>
                <p className="flex gap-2.5 leading-relaxed">
                  <Check className="mt-1 text-gold-text" />
                  {o.fix}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The stack, bonuses, guarantee and price ─────────────────────── */}
      <section aria-labelledby="stack-heading" className="relative isolate overflow-hidden bg-navy-deep py-20 text-white sm:py-24">
        <div aria-hidden="true" className="absolute top-0 left-1/2 -z-10 h-[480px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-bright/10 blur-3xl" />
        <div className="mx-auto max-w-6xl px-7">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <Eyebrow onNavy>The whole offer</Eyebrow>
            <h2 id="stack-heading" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Everything you get, <span className="text-gold-bright">and what it costs</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-8">
              <p className="mb-4 font-mono text-[0.7rem] font-semibold tracking-[0.1em] text-white/60 uppercase">
                {offer.serviceName}
              </p>
              <ul className="mb-6 flex flex-col gap-3">
                <li className="flex gap-3 text-white/90">
                  <Check className="mt-1 text-gold-bright" />
                  <span><strong className="font-semibold text-white">{offer.entry.name}</strong>, within 24 hours</span>
                </li>
                {offer.included.map((item) => (
                  <li key={item} className="flex gap-3 text-white/90">
                    <Check className="mt-1 text-gold-bright" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
                {offer.bonuses.map((b) => (
                  <div key={b.title} className="flex gap-3 rounded-md border border-gold-bright/30 bg-gold-bright/[0.07] p-4">
                    <span className="h-fit rounded-full bg-gold-bright px-2 py-0.5 font-mono text-[0.65rem] font-bold tracking-[0.08em] text-gold-bright-ink uppercase">
                      Bonus
                    </span>
                    <div>
                      <p className="mb-0.5 font-semibold">{b.title}</p>
                      <p className="text-sm leading-relaxed text-white/70">{b.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-gold-bright/40 bg-gold-bright/[0.08] p-7">
                <div className="mb-3 flex items-center gap-3">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 text-gold-bright" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
                    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6L12 3Z" />
                    <path d="m8.8 12.2 2.3 2.3 4.2-4.6" />
                  </svg>
                  <p className="text-lg font-bold">{offerGuarantee.title}</p>
                </div>
                <p className="mb-2 leading-relaxed text-white/85">{offerGuarantee.body}</p>
                <p className="text-sm text-white/65">{offerGuarantee.keep}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <p className="mb-4 font-mono text-[0.7rem] font-semibold tracking-[0.1em] text-white/60 uppercase">
                  What it costs
                </p>
                <dl className="flex flex-col divide-y divide-white/10">
                  {offer.price.map((p) => (
                    <div key={p.label} className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-sm text-white/75">{p.label}</dt>
                      <dd className={`text-right font-mono text-sm font-semibold ${p.value === "Free" ? "text-gold-bright" : "text-white"}`}>
                        {p.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Proof ───────────────────────────────────────────────────────── */}
      {proof.length > 0 && (
        <section aria-labelledby="proof-heading" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-7">
            <div className="mx-auto mb-12 max-w-xl text-center">
              <Eyebrow>Proof</Eyebrow>
              <h2 id="proof-heading" className="mb-3.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                We&rsquo;ve <span className="hl">done this before</span>
              </h2>
              <p className="text-text-muted text-pretty">
                From real contracts. Client names stay private until they say otherwise.
              </p>
            </div>
            <div className={`mx-auto grid gap-5 ${proof.length > 1 ? "max-w-4xl md:grid-cols-2" : "max-w-md"}`}>
              {proof.map((cs) => (
                <div key={cs.slug} className="reveal">
                  <CaseStudyCard cs={cs} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Close ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="close-heading" className="relative isolate overflow-hidden bg-navy-deep py-20 text-white sm:py-24">
        <div aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-bright/10 blur-3xl" />
        <div className="mx-auto max-w-2xl px-7 text-center">
          <Eyebrow onNavy>Start with step one</Eyebrow>
          <h2 id="close-heading" className="mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Get your {offer.entry.name.replace(/^Free /, "free ")}. Decide after you&rsquo;ve read it.
          </h2>
          <p className="mb-8 text-white/75 text-pretty">
            {offer.entry.send} Back within 24 hours, in writing. Free, with no sales call.
          </p>
          <Button href={reviewHref} variant="gold-bright" arrow event={ev("close_cta")}>
            Get my {offer.entry.name.replace(/^Free /, "free ")}
          </Button>
          <p className="mt-6 text-sm text-white/60">
            Rather ask one question first?{" "}
            <a href={`mailto:${contactEmail}`} data-event={ev("email")} className="font-semibold text-gold-bright hover:underline">
              Email {contactEmail}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
