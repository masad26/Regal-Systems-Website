"use client";

import posthog from "posthog-js";
import {
  ATTRIBUTION_KEY,
  CONSENT_KEY,
  REGION_COOKIE,
  type FirstTouch,
} from "@/config/analytics";

export const CONSENT_EVENT = "rs:consent";
const TEST_KEY = "rs_consent_test";

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

/** True for visitors who must opt in first (EU/EEA/UK/CH, or ?consent_test=1). */
export function consentRequired(): boolean {
  return safe(
    () =>
      document.cookie.split("; ").includes(`${REGION_COOKIE}=1`) ||
      sessionStorage.getItem(TEST_KEY) === "1",
    false,
  );
}

export function rememberConsentTest() {
  safe(() => {
    if (new URLSearchParams(location.search).get("consent_test") === "1") {
      sessionStorage.setItem(TEST_KEY, "1");
    }
  }, undefined);
}

export function getConsent(): "granted" | "denied" | null {
  const v = safe(() => localStorage.getItem(CONSENT_KEY), null);
  return v === "granted" || v === "denied" ? v : null;
}

/** Whether analytics may run and store anything on this device. */
export function canTrack(): boolean {
  const consent = getConsent();
  if (consent) return consent === "granted";
  return !consentRequired();
}

/** Saves where this visitor first came from (only once, only if allowed). */
export function saveFirstTouch() {
  if (!canTrack()) return;
  safe(() => {
    if (localStorage.getItem(ATTRIBUTION_KEY)) return;
    const touch: FirstTouch = {
      landing: location.href,
      referrer: document.referrer,
      at: new Date().toISOString(),
    };
    localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(touch));
  }, undefined);
}

function announce() {
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function grantConsent() {
  safe(() => localStorage.setItem(CONSENT_KEY, "granted"), undefined);
  if (posthog.__loaded) {
    posthog.opt_in_capturing();
    posthog.startSessionRecording();
  }
  saveFirstTouch();
  announce();
}

export function denyConsent() {
  safe(() => {
    localStorage.setItem(CONSENT_KEY, "denied");
    localStorage.removeItem(ATTRIBUTION_KEY);
  }, undefined);
  if (posthog.__loaded) posthog.opt_out_capturing();
  announce();
}

let forcedOpen = false;

/** Re-opens the banner (footer "Cookie settings" link). */
export function openConsentBanner() {
  forcedOpen = true;
  announce();
}

export function closeConsentBanner() {
  forcedOpen = false;
}

export function bannerShouldShow(): boolean {
  return forcedOpen || (consentRequired() && getConsent() === null);
}
