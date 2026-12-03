import { fitFor, fitNotFor } from "@/content/d1-fix";
import { D1SectionHeading } from "@/components/marketing/d1-section-heading";

function FitList({
  title,
  items,
  positive,
}: {
  title: string;
  items: string[];
  positive: boolean;
}) {
  return (
    <div
      className={`rounded-md border bg-surface p-6 shadow-sm sm:p-8 ${
        positive ? "border-brand/40 border-t-4 border-t-brand" : "border-border border-t-4 border-t-text-faint"
      }`}
    >
      <h3 className="mb-5 text-lg font-bold tracking-tight">{title}</h3>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed">
            <span
              aria-hidden="true"
              className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                positive
                  ? "bg-brand text-brand-ink"
                  : "bg-surface-sunken text-text-muted"
              }`}
            >
              {positive ? "✓" : "✗"}
            </span>
            <span className="sr-only">{positive ? "Yes:" : "No:"}</span>
            <span className={positive ? "" : "text-text-muted"}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function D1FitCards({ goodFit = fitFor }: { goodFit?: string[] }) {
  return (
    <section aria-labelledby="who-for" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-7">
        <D1SectionHeading id="who-for" title="Who this is for, and who it isn't" />
        <div className="grid gap-5 md:grid-cols-2">
          <FitList title="This is for you if:" items={goodFit} positive />
          <FitList title="This is not for you if:" items={fitNotFor} positive={false} />
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center leading-relaxed text-text-muted text-pretty">
          Not sure where you stand?{" "}
          <a href="#fit" className="font-semibold text-brand underline underline-offset-4 dark:text-gold">
            Send us your day-1 retention by platform and main country
          </a>
          , and we&rsquo;ll tell you honestly whether this fits.
        </p>
      </div>
    </section>
  );
}
