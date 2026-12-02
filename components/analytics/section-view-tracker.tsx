"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

/**
 * Sends `event` once per <main> section the visitor actually scrolls to, so a
 * funnel can show how far down the page people get (e.g. do they reach the
 * price?). The section name comes from its id, aria-labelledby or aria-label.
 */
export function SectionViewTracker({ event }: { event: string }) {
  useEffect(() => {
    if (!posthog.__loaded) return;
    const sections = Array.from(document.querySelectorAll("main section"));
    const seen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || seen.has(entry.target)) continue;
          seen.add(entry.target);
          observer.unobserve(entry.target);
          const el = entry.target;
          const index = sections.indexOf(el);
          posthog.capture(event, {
            section:
              el.id ||
              el.getAttribute("aria-labelledby") ||
              el.getAttribute("aria-label") ||
              (index === 0 ? "hero" : `section-${index + 1}`),
            position: index + 1,
          });
        }
      },
      // Counts once the section crosses the middle of the screen, which works
      // for sections taller than the viewport too.
      { rootMargin: "0px 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [event]);

  return null;
}
