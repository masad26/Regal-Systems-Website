"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/analytics/consent";
import { syncGoogleAds } from "@/lib/analytics/google-ads";

/**
 * Put on pages that Google Ads campaigns send people to, and on /estimator,
 * where the conversion (a sent review request) happens. The conversion itself
 * is reported by the review form (components/marketing/estimator-form.tsx).
 */
export function GoogleAdsTag() {
  useEffect(() => {
    syncGoogleAds();
    window.addEventListener(CONSENT_EVENT, syncGoogleAds);
    return () => window.removeEventListener(CONSENT_EVENT, syncGoogleAds);
  }, []);
  return null;
}
