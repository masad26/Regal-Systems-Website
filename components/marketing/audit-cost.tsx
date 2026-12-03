import { protects } from "@/content/d1-audit";
import { auditOffer } from "@/config/d1-audit";
import { AuditLeakCalculator } from "@/components/marketing/audit-leak-calculator";

export function AuditCost() {
  return (
    <section
      aria-labelledby="cost"
      className="bg-brand py-16 text-brand-ink sm:py-24 dark:bg-surface dark:text-text"
    >
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-7 md:grid-cols-[1fr_1.25fr] md:items-start md:gap-12">
        <div>
          <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-[#dcb56c] uppercase">
            Why it matters
          </p>
          <h2
            id="cost"
            className="mb-5 scroll-mt-28 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            A weak day one quietly eats your ad budget
          </h2>
          <p className="mb-8 text-lg leading-relaxed opacity-85 text-pretty">
            Every player who leaves within 24 hours is an install you paid
            for and never earn back. Put in your own numbers to see what that
            costs you. The audit tells you exactly where those players leave
            and why.
          </p>

          <ul className="flex flex-col gap-5">
            {protects.map((p) => (
              <li key={p.lead} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#dcb56c] text-sm font-bold text-[#201804]"
                >
                  ✓
                </span>
                <span>
                  <strong className="font-semibold">{p.lead}</strong>{" "}
                  <span className="opacity-85">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <AuditLeakCalculator auditPrice={auditOffer.price} />
      </div>
    </section>
  );
}
