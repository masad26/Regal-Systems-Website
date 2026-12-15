"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { bookCallHref } from "@/config/contact";
import { ProblemIcon } from "@/components/marketing/problem-icon";
import {
  getOffersByLane,
  laneBase,
  offerHref,
  type Lane,
} from "@/content/problem-offers";

// Site header navigation: Home, an "Offers" menu that lists every problem
// offer (content/problem-offers.ts) and expands on click, Case Studies.
// No Pricing link: the owner took /pricing out of the navigation 2026-12-15.
// Below md the same links live in a menu button panel.
// Menus close on route change, Escape, or a click outside.

const plainLinks = [
  { href: "/case-studies", label: "Case Studies" },
];

const groups: { lane: Lane; label: string; allLabel: string }[] = [
  { lane: "game", label: "Making a game", allLabel: "All game services" },
  { lane: "startup", label: "Building an app or startup", allLabel: "All startup services" },
];

const freeStep = (name: string) => name.replace(/^Free /, "");

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
    </svg>
  );
}

function OfferItem({ lane, compact = false }: { lane: Lane; compact?: boolean }) {
  return (
    <ul className={`grid gap-2 ${compact ? "" : lane === "game" ? "sm:grid-cols-2" : ""}`}>
      {getOffersByLane(lane).map((o) => (
        <li key={o.key}>
          <Link
            href={offerHref(o)}
            data-event={`nav_offer_${o.key}`}
            className="group flex gap-3 rounded-md p-3 transition-colors hover:bg-bg focus-visible:outline-2 focus-visible:outline-gold"
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:-rotate-6 ${lane === "game" ? "bg-brand-soft text-brand" : "bg-gold-soft text-gold-text"}`}>
              <ProblemIcon name={o.key} className="h-5 w-5" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-sm leading-snug font-semibold text-text">“{o.pain}”</span>
              <span className="font-mono text-[0.72rem] text-gold-text">
                Free first step: {freeStep(o.entry.name)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function GroupHeading({ lane, label, allLabel }: { lane: Lane; label: string; allLabel: string }) {
  return (
    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-3">
      <p className={`rounded-full px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold tracking-[0.08em] uppercase ${lane === "game" ? "bg-brand text-brand-ink" : "bg-gold text-gold-ink"}`}>
        {label}
      </p>
      <Link href={laneBase[lane].path} className="text-[0.8rem] font-semibold text-text-muted hover:text-text">
        {allLabel} →
      </Link>
    </div>
  );
}

export function SiteNavLinks() {
  const pathname = usePathname();
  // Which menu is open, remembered with the path it was opened on, so it
  // closes by itself when the visitor navigates.
  const [open, setOpen] = useState<{ menu: "offers" | "mobile"; path: string } | null>(null);
  const isOpen = (menu: "offers" | "mobile") => open?.menu === menu && open.path === pathname;
  const toggle = (menu: "offers" | "mobile") =>
    setOpen(isOpen(menu) ? null : { menu, path: pathname });
  const rootRef = useRef<HTMLDivElement>(null);
  const anyOpen = open !== null && open.path === pathname;

  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.closest("header")?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [anyOpen]);

  const offersActive = getOffersByLane("game")
    .concat(getOffersByLane("startup"))
    .some((o) => pathname === offerHref(o));

  const linkClass = (active: boolean) =>
    `group relative py-1 text-sm font-medium ${active ? "text-text" : "text-text-muted hover:text-text"}`;
  const underline = (active: boolean) =>
    `absolute -bottom-0.5 left-0 h-px bg-gold transition-[right] duration-200 ${active ? "right-0" : "right-full group-hover:right-0"}`;

  return (
    <div ref={rootRef} className="contents">
      {/* ── Desktop ───────────────────────────────────────────────────── */}
      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={linkClass(pathname === "/")}>
          Home
          <span className={underline(pathname === "/")} />
        </Link>

        <button
          type="button"
          aria-expanded={isOpen("offers")}
          aria-controls="offers-menu"
          data-event="nav_offers_toggle"
          onClick={() => toggle("offers")}
          className={`${linkClass(offersActive || isOpen("offers"))} inline-flex items-center gap-1.5`}
        >
          Offers
          <span className="rounded-full bg-gold-soft px-1.5 font-mono text-[0.6rem] font-bold text-gold-text">FREE</span>
          <Chevron open={isOpen("offers")} />
          <span className={underline(offersActive || isOpen("offers"))} />
        </button>

        {plainLinks.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
              {link.label}
              <span className={underline(active)} />
            </Link>
          );
        })}
      </nav>

      {isOpen("offers") && (
        <div id="offers-menu" className="menu-in absolute inset-x-0 top-full hidden border-b border-border bg-surface shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)] md:block">
          <div className="mx-auto max-w-6xl px-7 py-7">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3 px-3">
              <div>
                <p className="text-lg font-bold tracking-tight">Start with the problem you have</p>
                <p className="text-sm text-text-muted">Every offer starts with something free, back within 24 hours.</p>
              </div>
            </div>
            <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
              {groups.map((g) => (
                <div key={g.lane}>
                  <GroupHeading {...g} />
                  <OfferItem lane={g.lane} />
                </div>
              ))}
            </div>
            <Link
              href="/estimator"
              data-event="nav_offers_review"
              className="group mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md bg-navy px-6 py-4 text-white transition-colors hover:bg-navy-deep"
            >
              <span className="text-sm">
                <strong className="font-semibold">Not sure which one is yours?</strong>{" "}
                <span className="text-white/75">Tell us where it&rsquo;s stuck and get a written plan and fixed quote in 24 hours.</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-bright">
                Free project review
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </div>
        </div>
      )}

      {/* ── Mobile ────────────────────────────────────────────────────── */}
      <button
        type="button"
        aria-expanded={isOpen("mobile")}
        aria-controls="mobile-menu"
        aria-label={isOpen("mobile") ? "Close menu" : "Open menu"}
        onClick={() => toggle("mobile")}
        className="order-last flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-text md:hidden"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {isOpen("mobile") ? <path d="m5 5 10 10M15 5 5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
        </svg>
      </button>

      {isOpen("mobile") && (
        <nav id="mobile-menu" aria-label="Main" className="menu-in absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-surface shadow-xl md:hidden">
          <div className="flex flex-col px-4 py-4">
            <Link href="/" className="rounded-md px-3 py-3 font-semibold hover:bg-bg">Home</Link>
            <p className="mt-2 mb-2 px-3 font-mono text-[0.7rem] font-semibold tracking-[0.1em] text-gold-text uppercase">
              Offers: start with your problem
            </p>
            {groups.map((g) => (
              <div key={g.lane} className="mb-3">
                <GroupHeading {...g} />
                <OfferItem lane={g.lane} compact />
              </div>
            ))}
            {plainLinks.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-md px-3 py-3 font-semibold hover:bg-bg">
                {link.label}
              </Link>
            ))}
            <a href={bookCallHref} target={bookCallHref.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" data-event="nav_call_click" className="rounded-md px-3 py-3 font-semibold hover:bg-bg">Book a call</a>
          </div>
        </nav>
      )}
    </div>
  );
}
