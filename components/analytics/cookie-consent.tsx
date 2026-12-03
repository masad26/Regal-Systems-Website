"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  CONSENT_EVENT,
  bannerShouldShow,
  closeConsentBanner,
  denyConsent,
  grantConsent,
} from "@/lib/analytics/consent";

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
}

/**
 * Asks visitors from opt-in regions (see config/analytics.ts) before any
 * analytics runs. Hidden everywhere else unless reopened from the footer.
 * Accept and Decline are given equal weight, as consent rules require.
 */
export function CookieConsent() {
  const show = useSyncExternalStore(subscribe, bannerShouldShow, () => false);
  if (!show) return null;

  const choose = (accept: boolean) => {
    closeConsentBanner();
    if (accept) grantConsent();
    else denyConsent();
  };

  const buttonClass =
    "rounded-[3px] px-5 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-md border border-border bg-surface p-5 text-text shadow-lg sm:inset-x-6 sm:bottom-6"
    >
      <p className="mb-4 text-sm leading-relaxed text-pretty">
        We&rsquo;d like to use cookies to see how visitors use this site,
        including recordings of page activity with anything you type hidden,
        and to measure whether our Google ads work. Nothing is collected unless you accept, and the site works the
        same either way.{" "}
        <Link
          href="/privacy"
          className="font-semibold underline underline-offset-4 hover:text-brand dark:hover:text-gold"
        >
          Privacy policy
        </Link>
      </p>
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => choose(true)}
          className={`${buttonClass} bg-brand text-brand-ink`}
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className={`${buttonClass} bg-brand text-brand-ink`}
        >
          Decline
        </button>
      </div>
    </div>
  );
}
