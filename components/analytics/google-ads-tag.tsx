"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/analytics/consent";
import { syncGoogleAds } from "@/lib/analytics/google-ads";

/** Put on pages that Google Ads campaigns send people to. */
export function GoogleAdsTag() {
  useEffect(() => {
    syncGoogleAds();
    window.addEventListener(CONSENT_EVENT, syncGoogleAds);
    return () => window.removeEventListener(CONSENT_EVENT, syncGoogleAds);
  }, []);
  return null;
}
