import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "gold-bright" | "ghost" | "ghost-invert" | "ghost-navy";
  arrow?: boolean;
  className?: string;
  /** Analytics hook: rendered as data-event for a future tracking script. */
  event?: string;
};

const base =
  "group inline-flex items-center gap-2 rounded-[3px] px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2";

const variants = {
  gold: "bg-gold-cta text-gold-cta-ink px-7 py-3.5 text-base font-bold shadow-[0_4px_18px_-4px_color-mix(in_srgb,var(--gold-cta)_55%,transparent)] hover:shadow-[0_8px_28px_-4px_color-mix(in_srgb,var(--gold-cta)_65%,transparent)]",
  // Primary button on a navy surface (CTA band, navy closing sections): the
  // lighter gold stands out against navy where --gold-cta looks dim.
  "gold-bright": "bg-gold-bright text-gold-bright-ink px-7 py-3.5 text-base font-bold shadow-[0_0_28px_-6px_color-mix(in_srgb,var(--gold-bright)_70%,transparent)] hover:shadow-[0_0_36px_-4px_color-mix(in_srgb,var(--gold-bright)_80%,transparent)]",
  ghost: "bg-transparent text-text border border-border hover:border-brand",
  // For use on a dark/branded surface (e.g. the navy CTA band): text-brand-ink
  // already inverts correctly per theme, so this can't lose the cascade
  // fight the way passing a conflicting `text-*` className override would.
  "ghost-invert":
    "bg-transparent text-brand-ink border border-brand-ink/35 hover:border-gold",
  // On the fixed navy surfaces (bg-navy / bg-navy-deep), which stay navy in dark mode.
  "ghost-navy":
    "bg-white/5 text-white border border-white/30 hover:border-gold-bright hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "gold",
  arrow,
  className = "",
  event,
}: ButtonProps) {
  const combinedClassName = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <span className="text-xs transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );

  // Plain anchor for same-page hash links: next/link's client-side transition
  // doesn't reliably re-trigger the browser's native scroll-to-anchor when
  // the pathname isn't changing (e.g. clicking #contact while already
  // scrolled elsewhere on the same page).
  // Static files (e.g. a PDF) also get a plain anchor: they aren't routes.
  // External links (e.g. the Calendly booking page) open in a new tab.
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClassName} data-event={event}>
        {content}
      </a>
    );
  }

  if (href.startsWith("#") || href.startsWith("mailto:") || /\.[a-z0-9]+$/i.test(href)) {
    return (
      <a href={href} className={combinedClassName} data-event={event}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={combinedClassName} data-event={event}>
      {content}
    </Link>
  );
}
