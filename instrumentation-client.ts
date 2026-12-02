// Runs in the browser before the app hydrates (Next.js client instrumentation).
import posthog from "posthog-js";
import { POSTHOG_KEY, POSTHOG_UI_HOST, analyticsEnabled } from "@/config/analytics";
import { canTrack, rememberConsentTest, saveFirstTouch } from "@/lib/analytics/consent";

rememberConsentTest();

if (analyticsEnabled) {
  // Visitors who must opt in (EU/EEA/UK/CH) start opted out: nothing is sent
  // and nothing is stored until they accept in the consent banner.
  const startOptedOut = !canTrack();

  posthog.init(POSTHOG_KEY, {
    api_host: "/ingest",
    ui_host: POSTHOG_UI_HOST,
    defaults: "2026-08-30",
    // Only people who submit a form get a person profile; everyone else stays
    // anonymous, which keeps event costs down.
    person_profiles: "identified_only",
    // Replays mask every input by default; keep it that way so nothing typed
    // into the lead forms is recorded.
    session_recording: { maskAllInputs: true },
    opt_out_capturing_by_default: startOptedOut,
    opt_out_persistence_by_default: startOptedOut,
  });

  // Every element carrying data-event="..." (CTAs, downloads, outbound links)
  // becomes a named PostHog event. Forms are tracked in their own components,
  // where success can be told apart from a failed submit.
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.("[data-event]");
      if (!el || el.tagName === "FORM") return;
      posthog.capture(el.getAttribute("data-event")!, {
        href: el.getAttribute("href") ?? undefined,
        label: el.textContent?.trim().slice(0, 80),
      });
    },
    { capture: true },
  );
}

// First-touch attribution for lead emails (skipped until consent where
// consent is required).
saveFirstTouch();
