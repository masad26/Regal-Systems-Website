import { WinterScene } from "@/components/marketing/winter";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { EstimatorForm } from "@/components/marketing/estimator-form";
import { GoogleAdsTag } from "@/components/analytics/google-ads-tag";
import { CountUp } from "@/components/marketing/count-up";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { webApplicationSchema } from "@/lib/seo/web-application";
import { getOfferByKey, offerKeyForService } from "@/content/problem-offers";
import { testimonials } from "@/content/testimonials";
import { trackRecord } from "@/content/shipped-games";

// Free project review (URL kept as /estimator so existing links work).
// ?offer=<key> picks the problem in the form; older ?service=<value> links
// are mapped to the offer that sells that service.

export function generateMetadata(): Metadata {
  return {
    title: "Free Project Review",
    description:
      "Tell us the problem you're facing with your game or product. Within 24 hours you get a written plan and a fixed quote, free. NDA available on request.",
    alternates: { canonical: "/estimator" },
  };
}

type Props = {
  searchParams: Promise<{ service?: string | string[]; offer?: string | string[] }>;
};

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v) ?? "";

const nextSteps = [
  { n: "01", title: "Tell us the problem", text: "Four fields. Takes about a minute." },
  { n: "02", title: "We look at it", text: "A senior developer reads what you sent, and the project if you shared it." },
  { n: "03", title: "Your plan, within 24 hours", text: "In writing: what we'd do and a fixed price. Yours to keep." },
];

export default async function EstimatorPage({ searchParams }: Props) {
  const params = await searchParams;
  const offer =
    getOfferByKey(first(params.offer)) ??
    getOfferByKey(offerKeyForService(first(params.service)) ?? "");
  const quote = testimonials.find((t) => t.slug === "kanso-ogbolu") ?? testimonials[0];

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="relative isolate overflow-hidden bg-navy-deep py-14 text-white sm:py-20">
          <WinterScene lights />
          <div aria-hidden="true" className="absolute -top-40 -left-40 -z-10 h-[620px] w-[620px] rounded-full bg-gold-bright/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-40 -bottom-60 -z-10 h-[620px] w-[620px] rounded-full bg-navy blur-3xl" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />

          {/* Phones: intro, form, then the steps and proof. Desktop: intro and
              steps on the left, the form spanning both rows on the right. */}
          <div className="mx-auto grid max-w-6xl items-start gap-x-16 gap-y-10 px-5 sm:px-7 lg:grid-cols-[1fr_1.05fr]">
            <div className="lg:col-start-1 lg:row-start-1 lg:pt-6">
              <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-gold-bright uppercase">
                <span className="animate-glow-pulse h-2 w-2 rounded-full bg-gold-bright" />
                {offer ? offer.entry.name : "Free project review"} · back in 24h
              </p>
              <h1 className="mb-5 text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
                Tell us what&rsquo;s stuck.{" "}
                <span className="text-gold-bright">Get a plan and a fixed price in 24 hours.</span>
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-white/75 text-pretty">
                {offer
                  ? `${offer.entry.send} We send back your ${offer.entry.name.replace(/^Free /, "free ")}, in writing, with no sales call.`
                  : "Pick the problem you're facing and tell us a little about it. We send back a written plan and a fixed quote, free, with no sales call."}
              </p>
            </div>

            {/* The form. */}
            <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[1.75rem] bg-gradient-to-br from-gold-bright/40 via-gold-bright/5 to-transparent blur-xl" />
              <div className="rounded-2xl border border-white/20 bg-surface p-6 text-text shadow-2xl sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xl font-bold tracking-tight">Get your free plan</p>
                    <p className="text-sm text-text-muted">No sales call. Back within 24 hours.</p>
                  </div>
                  <div className="flex -space-x-2.5">
                    {testimonials.map((t) => (
                      <Image key={t.slug} src={t.photo} alt="" width={34} height={34} className="h-8.5 w-8.5 rounded-full object-cover ring-2 ring-surface" />
                    ))}
                  </div>
                </div>
                <EstimatorForm initialOffer={offer?.key} />
              </div>
            </div>
            <div className="lg:col-start-1 lg:row-start-2">

              <ol className="relative mb-10 flex flex-col gap-5 before:absolute before:top-3 before:bottom-3 before:left-[1.1rem] before:w-px before:bg-gradient-to-b before:from-gold-bright before:to-white/10">
                {nextSteps.map((s) => (
                  <li key={s.n} className="relative flex gap-4">
                    <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-bright/50 bg-navy-deep font-mono text-xs font-bold text-gold-bright shadow-[0_0_18px_-4px_var(--gold-bright)]">
                      {s.n}
                    </span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-white/65">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <figure className="rounded-xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                <blockquote className="mb-4 text-[0.95rem] leading-relaxed text-white/85">
                  &ldquo;{quote.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <Image src={quote.photo} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-2 ring-gold-bright/60" />
                  <span className="text-sm">
                    <span className="block font-semibold">{quote.name}</span>
                    <span className="text-white/60">
                      {quote.title}
                      {quote.company ? `, ${quote.company}` : ""}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </div>

          </div>

          {/* Track record. */}
          <dl className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-x-6 px-5 sm:px-7 lg:grid-cols-4">
            {trackRecord.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1 border-t border-white/10 pt-5 pb-4">
                <dt className="text-sm text-white/60">{s.label}</dt>
                <dd className="font-mono text-2xl font-bold text-gold-bright sm:text-3xl">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
      {/* The review form reports Google Ads conversions (config/analytics.ts). */}
      <GoogleAdsTag />
      <JsonLd data={[organizationSchema(), webApplicationSchema()]} />
    </>
  );
}
