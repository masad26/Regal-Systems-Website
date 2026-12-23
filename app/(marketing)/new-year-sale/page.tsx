import { WinterScene } from "@/components/marketing/winter";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { NewYearSaleForm } from "@/components/marketing/new-year-sale-form";
import { GoogleAdsTag } from "@/components/analytics/google-ads-tag";
import { Button } from "@/components/ui/button";
import { SALE_PATH, getSale } from "@/config/new-year-sale";
import { getServiceLine } from "@/content/services";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { socialImageMetadata } from "@/lib/seo/social";

// New Year Flash Sale, landing page for the Google Ads sale creatives. The
// counter, the number of spots and the end date live in config/new-year-sale.ts.

// Re-rendered every 5 minutes so the page closes itself at the deadline.
export const revalidate = 300;

const title = "New Year Flash Sale: Free Game Upgrades";
const description =
  "The first 5 signups before December 31 get in-app purchases, ads, a launch on both stores, a better build and a performance report for their game, free.";

export function generateMetadata(): Metadata {
  return {
    title,
    description,
    alternates: { canonical: SALE_PATH },
    // A page that lives for a week shouldn't end up in search results.
    robots: { index: false, follow: true },
    ...socialImageMetadata({
      path: SALE_PATH,
      title,
      description,
      image: "/og/new-year-sale.jpg",
      alt: "New Year Flash Sale: $1,000+ of game work, you pay nothing",
    }),
  };
}

const hourly = getServiceLine("co-development")?.priceNote ?? "";
const launch = getServiceLine("porting")?.priceNote.replace(" flat", "") ?? "";

// Must match the ad creatives in the Google-Ads project.
const items = [
  { name: "In-app purchases", text: "Added to the game you already have.", price: hourly },
  { name: "Ads in your game", text: "Placed where they interrupt players least.", price: hourly },
  { name: "Launch on both stores", text: "Published on Google Play and the App Store.", price: launch },
  { name: "Improved game build", text: "We work on the build before it goes out.", price: hourly },
  { name: "Game Performance Report", text: "How your game runs today, in writing.", price: "" },
];

const faqs = [
  {
    q: "Do I have to buy anything?",
    a: "No. It's free just for signing up. You don't need to start a paid project with us.",
  },
  {
    q: "How do you pick the 5?",
    a: "First come, first served, in the order signups arrive. We confirm your spot by email within 24 hours.",
  },
  {
    q: "Who owns the game?",
    a: "You do. It goes live under your own developer accounts, never ours.",
  },
  {
    q: "Are there any fees from the stores?",
    a: "Google and Apple charge their own fees for a developer account. If you don't have one yet, you pay that to them directly. We charge nothing.",
  },
];

export default function NewYearSalePage() {
  const sale = getSale();
  const open = sale.status === "open";
  const closedText =
    sale.status === "full" ? "All 5 spots are taken." : "The New Year sale has ended.";

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="relative isolate overflow-hidden bg-navy-deep py-14 text-white sm:py-20">
          <WinterScene lights />
          <div className="mx-auto grid max-w-6xl items-start gap-x-16 gap-y-10 px-5 sm:px-7 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="mb-4 text-lg font-bold text-gold-bright">New Year Flash Sale</p>
              <h1 className="mb-5 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl">
                {launch}+ of game work. <span className="block text-gold-bright">You pay nothing.</span>
              </h1>
              <p className="mb-9 max-w-lg text-lg leading-relaxed text-white/80 text-pretty">
                {open
                  ? "Free for the first 5 signups before December 31. No paid project needed."
                  : closedText}
              </p>

              {/* Counter: SIGNUPS_DONE in config/new-year-sale.ts. */}
              <div className="max-w-lg rounded-2xl border border-white/15 bg-white/5 p-6">
                <div className="mb-5 flex items-end justify-between gap-4">
                  <p>
                    <span className="block font-mono text-5xl leading-none font-bold text-gold-bright sm:text-6xl">
                      {sale.taken}
                      <span className="text-white/60"> of {sale.total}</span>
                    </span>
                    <span className="mt-3 block font-semibold">signups so far</span>
                  </p>
                  <p className="text-right font-semibold text-white/80">
                    {open ? `${sale.left} ${sale.left === 1 ? "spot" : "spots"} left` : "Closed"}
                  </p>
                </div>
                <div aria-hidden="true" className="flex gap-2">
                  {Array.from({ length: sale.total }, (_, i) => (
                    <span
                      key={i}
                      className={`h-3 flex-1 rounded-full ${i < sale.taken ? "bg-gold-bright" : "bg-white/15"}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div id="signup" className="rounded-2xl bg-surface p-6 text-text shadow-2xl sm:p-8">
              {open ? (
                <>
                  <h2 className="mb-6 text-2xl font-bold tracking-tight">Claim your free spot</h2>
                  <NewYearSaleForm />
                </>
              ) : (
                <>
                  <h2 className="mb-3 text-2xl font-bold tracking-tight">{closedText}</h2>
                  <p className="mb-6 leading-relaxed text-text-muted">
                    You can still get a free project review: a written plan and a fixed price for
                    your game within 24 hours.
                  </p>
                  <Button href="/estimator" arrow event="sale_closed_review">
                    Get my free project review
                  </Button>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-7">
            <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">What you get, and what it costs</h2>
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="text-sm text-text-muted">
                  <th scope="col" className="pb-3 font-semibold">For your mobile game</th>
                  <th scope="col" className="pb-3 pl-4 text-right font-semibold whitespace-nowrap">Our price</th>
                  <th scope="col" className="pb-3 pl-4 text-right font-semibold whitespace-nowrap">You pay</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.name} className="border-t border-border">
                    <th scope="row" className="py-4 font-normal">
                      <span className="block font-semibold sm:text-lg">{item.name}</span>
                      <span className="text-sm text-text-muted">{item.text}</span>
                    </th>
                    <td className="py-4 pl-4 text-right whitespace-nowrap text-text-muted sm:text-lg">
                      {item.price && <s>{item.price}</s>}
                    </td>
                    <td className="py-4 pl-4 text-right text-xl font-bold text-gold-text sm:text-2xl">$0</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-surface-sunken py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-7">
            <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Before you sign up</h2>
            <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt className="mb-2 text-lg font-semibold">{f.q}</dt>
                  <dd className="leading-relaxed text-text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
            {open && (
              <div className="mt-10">
                <Button href="#signup" event="sale_bottom_cta">Claim my free spot</Button>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
      <GoogleAdsTag />
      <JsonLd data={[organizationSchema()]} />
    </>
  );
}
