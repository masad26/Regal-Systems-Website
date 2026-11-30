import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import {
  bonusDeadlineShort,
  bonusesActive,
  d1Offer,
  spotsFilled,
  usd,
} from "@/config/d1-offer";

export function D1WhyNow() {
  const reasons: { title: string; body: string }[] = [];

  if (spotsFilled()) {
    reasons.push({
      title: "Launch spots are filled.",
      body: `Current price: ${usd(d1Offer.regularPrice)}. Join the waitlist.`,
    });
  } else {
    reasons.push({
      title: `Launch price for ${d1Offer.spotsTotal} studios only.`,
      body: `We're launching this offer and taking just ${d1Offer.spotsTotal} studios at ${usd(
        d1Offer.launchPrice,
      )} all-in, in exchange for a short case study (anonymized if you prefer). Once the ${
        d1Offer.spotsTotal
      } spots are filled, the price goes to ${usd(d1Offer.regularPrice)}.`,
    });
  }

  if (bonusesActive()) {
    reasons.push({
      title: `Bonuses end on ${bonusDeadlineShort()}.`,
      body: "Sign up before then and the bonuses, worth over $3,000, are included.",
    });
  }

  reasons.push({
    title: "Why we're doing this.",
    body: "We'd rather prove results on 5 games than promise them to 50. You get senior Unity work at a launch price; we get a result we can show the next studio.",
  });

  return (
    <section aria-labelledby="why-now" className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-7">
        <D1SectionHeading id="why-now" title="Why now" />
        <ol className="flex flex-col gap-4">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              className="flex gap-5 rounded-md border border-border bg-surface p-5 shadow-sm sm:p-6"
            >
              <span
                aria-hidden="true"
                className="font-mono text-2xl leading-none font-bold text-gold-text"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="leading-relaxed text-text-muted">
                <strong className="font-semibold text-text">{r.title}</strong>{" "}
                {r.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
