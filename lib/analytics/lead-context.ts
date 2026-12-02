"use client";

import posthog from "posthog-js";
import { ATTRIBUTION_KEY, type FirstTouch } from "@/config/analytics";

/** Hidden form fields carrying where this lead came from, for the lead email. */
export type LeadContext = {
  sourceLanding: string;
  sourceReferrer: string;
  sourceFirstSeen: string;
  replayUrl: string;
};

export function readLeadContext(): LeadContext {
  let touch: Partial<FirstTouch> = {};
  try {
    touch = JSON.parse(localStorage.getItem(ATTRIBUTION_KEY) ?? "{}");
  } catch {
    // ignore
  }
  let replayUrl = "";
  try {
    if (posthog.__loaded) replayUrl = posthog.get_session_replay_url();
  } catch {
    // ignore
  }
  // Without a saved first touch (e.g. no consent), fall back to the current
  // page and referrer, which are read now and never stored.
  return {
    sourceLanding: touch.landing ?? location.href,
    sourceReferrer: touch.referrer ?? document.referrer,
    sourceFirstSeen: touch.at ?? "",
    replayUrl,
  };
}

/** Writes the lead context into a form's hidden inputs (named as the keys). */
export function fillLeadContext(form: HTMLFormElement) {
  const ctx = readLeadContext();
  for (const [name, value] of Object.entries(ctx)) {
    const input = form.elements.namedItem(name);
    if (input instanceof HTMLInputElement) input.value = value;
  }
}

export const LEAD_CONTEXT_FIELDS = [
  "sourceLanding",
  "sourceReferrer",
  "sourceFirstSeen",
  "replayUrl",
] as const;
