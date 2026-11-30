import { Button } from "@/components/ui/button";
import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { D1ValueCard } from "@/components/marketing/d1-value-card";
import { valueCards } from "@/content/d1-fix";
import {
  bonusDeadlineShort,
  bonusesActive,
  d1ComponentValues,
  d1Offer,
  spotsFilled,
  SPOTS_FILLED_MESSAGE,
  totalValueLabel,
  usd,
} from "@/config/d1-offer";

export function D1Pricing({ pdfAvailable }: { pdfAvailable: boolean }) {
  const filled = spotsFilled();
  const bonuses = bonusesActive();
  const total = totalValueLabel();

  const intro = filled
    ? `Everything below is worth ${total} if bought separately. ${SPOTS_FILLED_MESSAGE}`
    : `Everything below is worth ${total} if bought separately. For the first ${d1Offer.spotsTotal} studios, you get all of it for ${usd(
        d1Offer.launchPrice,
      )}, all-in, in exchange for a short case study. After that, the price goes to ${usd(
        d1Offer.regularPrice,
      )}.`;

  const rows: { item: string; worth: string }[] = [
    { item: "D1 Retention Audit", worth: usd(d1ComponentValues.audit) },
    { item: "Fix Sprint", worth: usd(d1ComponentValues.sprint) },
    { item: "Real-player test", worth: usd(d1ComponentValues.test) },
  ];
  if (bonuses) {
    rows.push({
      item: `Bonuses (if you sign up before ${bonusDeadlineShort()})`,
      worth: "over $3,000",
    });
  }

  return (
    <section aria-labelledby="pricing" className="bg-surface-sunken py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading id="pricing" eyebrow="The offer" title="What you get and what it costs" intro={intro} />

        <div className="mb-14 flex flex-col gap-4">
          {valueCards.map((card) => (
            <D1ValueCard
              key={card.id}
              summary={
                <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="text-lg font-bold tracking-tight">
                    {card.title}{" "}
                    <span className="font-normal text-text-muted">({card.when.toLowerCase()})</span>
                  </span>
                  <span className="font-mono text-sm font-semibold text-gold-text">
                    worth {usd(d1ComponentValues[card.id])}
                  </span>
                </span>
              }
            >
              <div className="grid gap-8 md:grid-cols-2">
                {card.lists.map((list) => (
                  <div key={list.heading}>
                    <h3 className="mb-3.5 font-semibold">{list.heading}</h3>
                    <ol className="flex list-decimal flex-col gap-2.5 pl-5 text-[0.93rem] leading-relaxed text-text-muted marker:font-mono marker:text-xs marker:text-gold-text">
                      {list.items.map((it) => (
                        <li key={it.text} className="pl-1">
                          {it.lead && <strong className="font-semibold text-text">{it.lead} </strong>}
                          {it.text}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </D1ValueCard>
          ))}
        </div>

        <div className="mx-auto max-w-2xl">
          <table className="w-full overflow-hidden rounded-md border border-border bg-surface text-[0.95rem] shadow-sm">
            <caption className="sr-only">Package value and price</caption>
            <thead>
              <tr className="bg-brand text-brand-ink">
                <th scope="col" className="px-4 py-3 text-left text-sm font-semibold sm:px-6">Item</th>
                <th scope="col" className="px-4 py-3 text-right text-sm font-semibold sm:px-6">Worth</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {rows.map((r) => (
                <tr key={r.item} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 text-left font-display font-normal sm:px-6">{r.item}</th>
                  <td className="px-4 py-3 text-right whitespace-nowrap sm:px-6">{r.worth}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-border">
                <th scope="row" className="px-4 py-3.5 text-left font-display font-bold sm:px-6">Total value</th>
                <td className="px-4 py-3.5 text-right font-bold whitespace-nowrap sm:px-6">{total}</td>
              </tr>
              {filled ? (
                <tr className="bg-gold-soft">
                  <td colSpan={2} className="px-4 py-5 text-center font-display font-bold text-gold-text sm:px-6">
                    {SPOTS_FILLED_MESSAGE}
                  </td>
                </tr>
              ) : (
                <>
                  <tr className="bg-gold text-gold-ink">
                    <th scope="row" className="px-4 py-5 text-left font-display text-base font-bold sm:px-6 sm:text-lg">
                      Launch price, all-in (first {d1Offer.spotsTotal} studios)
                    </th>
                    <td className="px-4 py-5 text-right text-2xl font-bold whitespace-nowrap sm:px-6 sm:text-3xl">
                      {usd(d1Offer.launchPrice)}
                    </td>
                  </tr>
                  <tr className="border-t border-border text-text-muted">
                    <th scope="row" className="px-4 py-3 text-left font-display font-normal sm:px-6">
                      Price after the first {d1Offer.spotsTotal} studios
                    </th>
                    <td className="px-4 py-3 text-right whitespace-nowrap sm:px-6">{usd(d1Offer.regularPrice)}</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>

          <div className="mt-8 flex flex-col items-center gap-4">
            <Button href="#fit" arrow event="d1_claim_spot_click" className="w-full justify-center sm:w-auto">
              {filled ? "Join the waitlist" : "Claim a launch spot"}
            </Button>
            {pdfAvailable && (
              <a
                href={d1Offer.pdfUrl}
                data-event="d1_pdf_download"
                className="text-sm font-semibold text-brand underline underline-offset-4 dark:text-gold"
              >
                Download the offer (PDF)
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
