import { bonuses } from "@/content/d1-fix";
import { bonusDeadlineLong, bonusDeadlineShort, usd } from "@/config/d1-offer";
import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { stackCell, stackRow, stackTable, stackThead } from "@/components/marketing/d1-table";

// Rendered by the page only while bonusesActive() is true.
export function D1Bonuses() {
  const short = bonusDeadlineShort();
  return (
    <section aria-labelledby="bonuses" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading
          id="bonuses"
          eyebrow={`Bonuses end ${bonusDeadlineLong()}`}
          title={`Bonuses: sign up before ${short}`}
          intro={`Sign up before ${bonusDeadlineLong()} and these bonuses, worth over $3,000 on their own, are added free. After ${short} the package stays the same, but the bonuses are no longer included.`}
        />
        <table className={stackTable}>
          <thead className={stackThead}>
            <tr className="bg-brand text-brand-ink">
              <th scope="col" className="px-5 py-3.5 text-left text-sm font-semibold">Bonus</th>
              <th scope="col" className="px-5 py-3.5 text-left text-sm font-semibold">What it does for you</th>
              <th scope="col" className="px-5 py-3.5 text-right text-sm font-semibold">Worth</th>
            </tr>
          </thead>
          <tbody>
            {bonuses.map((b) => (
              <tr key={b.bonus} className={stackRow}>
                <td data-label="Bonus" className={`${stackCell} font-semibold`}>
                  {b.bonus}
                </td>
                <td data-label="What it does for you" className={`${stackCell} text-text-muted`}>
                  {b.does}
                </td>
                <td data-label="Worth" className={`${stackCell} font-mono font-semibold whitespace-nowrap text-gold-text md:text-right`}>
                  {usd(b.worth)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
