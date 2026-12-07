"use client";

import { GOOGLE_ADS, analyticsEnabled, googleAdsConfigured } from "@/config/analytics";
import { canTrack } from "@/lib/analytics/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

let loaded = false;

// Google's tag only understands the `arguments` object, not a plain array.
function gtag(..._args: unknown[]) {
  void _args;
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/**
 * Loads the Google Ads tag if this visitor allows tracking, and switches it
 * off again if they later opt out. Measures conversions only: no remarketing.
 */
export function syncGoogleAds() {
  if (!analyticsEnabled || !googleAdsConfigured) return;
  const allowed = canTrack();
  if (!loaded && !allowed) return;

  const choice = allowed ? "granted" : "denied";
  gtag("consent", loaded ? "update" : "default", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  if (loaded) return;

  loaded = true;
  gtag("js", new Date());
  gtag("config", GOOGLE_ADS.id);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS.id}`;
  document.head.appendChild(script);
}

/** Tells Google Ads that an audit request was really submitted. */
export function reportAuditRequest() {
  if (!loaded || !canTrack()) return;
  gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS.id}/${GOOGLE_ADS.auditRequestLabel}`,
  });
}

/** Tells Google Ads that a visitor clicked through to book a call. */
export function reportBookCall() {
  if (!loaded || !canTrack() || !GOOGLE_ADS.bookCallLabel) return;
  gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS.id}/${GOOGLE_ADS.bookCallLabel}`,
    transport_type: "beacon",
  });
}
