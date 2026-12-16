// PostHog product analytics (session replay, funnels, custom events).
//
// The project token is PostHog's public, write-only key: it can only send
// events, never read them, and is meant to ship in browser code. Project 783946
// on PostHog US Cloud (https://us.posthog.com/project/783946).
//
// Events are sent to /ingest on our own domain and proxied to PostHog by the
// rewrites in next.config.ts, so the CSP stays `connect-src 'self'` and ad
// blockers don't drop them.
export const POSTHOG_KEY = "phc_Bd9EWE2Aa2iBzJwnzFmsjEZMz2YugGDbrEZbhHrLCiRe";
export const POSTHOG_UI_HOST = "https://us.posthog.com";

// Off in `npm run dev` so local testing doesn't pollute the data. Set
// NEXT_PUBLIC_POSTHOG_DEV=1 to turn it on locally (e.g. to check an event).
export const analyticsEnabled =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_POSTHOG_DEV === "1";

// UNUSED since 2026-12-16: /d1-audit, the only page that rendered
// <GoogleAdsTag />, was removed, so no page loads Google's tag now. The code
// (components/analytics/google-ads-tag.tsx, lib/analytics/google-ads.ts) is
// kept for moving conversion tracking to the free review form; update the
// privacy page when it goes live again.
// Google Ads conversion tracking (originally for /d1-audit). All values are public and come
// from the conversion actions' event snippets in Google Ads (send_to:
// 'AW-XXXXXXXXXX/label'). While the id or auditRequestLabel is empty, no Google
// code loads and the CSP in next.config.ts stays closed to Google.
// - auditRequestLabel: "D1 Retention - Website Lead Form" (request sent).
// - bookCallLabel: "D1 Book call click" (clicked the booking link). A softer
//   signal used only by the D1 campaign's custom goal; empty turns it off.
export const GOOGLE_ADS = {
  id: "AW-816530279",
  auditRequestLabel: "P8I3CLK1p8QdEOeGrYUD",
  bookCallLabel: "Rjr-CKH9nccdEOeGrYUD",
};
export const googleAdsConfigured = Boolean(
  GOOGLE_ADS.id && GOOGLE_ADS.auditRequestLabel,
);

// First-touch attribution, saved once per browser so a lead who comes back
// days later is still credited to the link that first brought them in.
export const ATTRIBUTION_KEY = "rs_first_touch";

export type FirstTouch = { landing: string; referrer: string; at: string };

// Consent. Visitors from these countries (EU, EEA, UK, Switzerland) need to
// opt in before analytics cookies or recordings, so PostHog starts opted out
// for them and a consent banner asks. Everyone else is tracked by default and
// can still opt out from "Cookie settings" in the footer.
// proxy.ts sets REGION_COOKIE ("1" = consent required) from Vercel's
// x-vercel-ip-country header. Add ?consent_test=1 to any URL to see the banner
// from anywhere (lasts for that browser tab).
export const REGION_COOKIE = "rs_cr";
export const CONSENT_KEY = "rs_consent"; // "granted" | "denied"
export const CONSENT_COUNTRIES = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
  "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES",
  "SE",
  // EEA, UK, Switzerland
  "IS", "LI", "NO", "GB", "CH",
]);
