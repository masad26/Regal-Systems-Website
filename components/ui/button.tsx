import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "ghost" | "ghost-invert";
  arrow?: boolean;
  className?: string;
};

const base =
  "group inline-flex items-center gap-2 rounded-[3px] px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2";

const variants = {
  gold: "bg-gold text-gold-ink px-7 py-3.5 text-base font-bold shadow-[0_4px_18px_-4px_color-mix(in_srgb,var(--gold)_55%,transparent)] hover:shadow-[0_8px_28px_-4px_color-mix(in_srgb,var(--gold)_65%,transparent)]",
  ghost: "bg-transparent text-text border border-border hover:border-brand",
  // For use on a dark/branded surface (e.g. the navy CTA band): text-brand-ink
  // already inverts correctly per theme, so this can't lose the cascade
  // fight the way passing a conflicting `text-*` className override would.
  "ghost-invert":
    "bg-transparent text-brand-ink border border-brand-ink/35 hover:border-gold",
};

export function Button({
  href,
  children,
  variant = "gold",
  arrow,
  className = "",
}: ButtonProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {arrow && (
        <span className="text-xs transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      )}
    </Link>
  );
}
