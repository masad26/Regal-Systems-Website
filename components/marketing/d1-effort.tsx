import { effortSplit } from "@/content/d1-fix";
import { D1SectionHeading } from "@/components/marketing/d1-section-heading";
import { stackCell, stackRow, stackTable, stackThead } from "@/components/marketing/d1-table";

export function D1Effort() {
  return (
    <section aria-labelledby="effort" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading
          id="effort"
          eyebrow="With less effort from your team"
          title="Your team keeps shipping your roadmap"
          intro="We take the retention work off their plate."
        />

        <table className={stackTable}>
          <thead className={stackThead}>
            <tr>
              <th scope="col" className="w-1/2 bg-brand px-5 py-3.5 text-left text-sm font-semibold text-brand-ink">
                We do
              </th>
              <th scope="col" className="w-1/2 bg-surface-sunken px-5 py-3.5 text-left text-sm font-semibold">
                Your team does
              </th>
            </tr>
          </thead>
          <tbody>
            {effortSplit.map((row) => (
              <tr key={row.we} className={stackRow}>
                <td data-label="We do" className={stackCell}>
                  {row.we}
                </td>
                <td data-label="Your team does" className={`${stackCell} text-text-muted`}>
                  {row.you}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-8 rounded-md border border-gold/40 bg-gold-soft px-6 py-5 leading-relaxed text-pretty">
          <strong className="font-semibold">
            Total time from your team: about 4 to 6 hours over 6 weeks.
          </strong>{" "}
          No new hires, no pausing your roadmap, no long meetings: one 30-minute
          check-in a week, and a short daily update in your Slack or Discord.
        </p>
      </div>
    </section>
  );
}
