"use client";

import { openConsentBanner } from "@/lib/analytics/consent";

/** Footer link that reopens the consent banner so anyone can change their choice. */
export function CookieSettingsLink({
  className = "",
  label = "Cookie settings",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button type="button" onClick={openConsentBanner} className={`cursor-pointer ${className}`}>
      {label}
    </button>
  );
}
