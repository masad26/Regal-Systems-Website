"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/analytics/consent";
import { reportBookCall, syncGoogleAds } from "@/lib/analytics/google-ads";

// Links with this data-event (the booking link on /d1-audit) count as a
// "D1 Book call click" conversion.
const BOOK_CALL_SELECTOR = '[data-event="audit_booking_click"]';

function onClick(event: MouseEvent) {
  const target = event.target;
  if (target instanceof Element && target.closest(BOOK_CALL_SELECTOR)) {
    reportBookCall();
  }
}

/** Put on pages that Google Ads campaigns send people to. */
export function GoogleAdsTag() {
  useEffect(() => {
    syncGoogleAds();
    window.addEventListener(CONSENT_EVENT, syncGoogleAds);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(CONSENT_EVENT, syncGoogleAds);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
