"use client";

import { openConsentBanner } from "@/lib/analytics/consent";

/** Footer link that reopens the consent banner so anyone can change their choice. */
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentBanner} className={`cursor-pointer ${className}`}>
      Cookie settings
    </button>
  );
}
