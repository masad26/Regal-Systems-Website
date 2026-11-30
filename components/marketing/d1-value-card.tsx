"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Native <details>: keyboard-accessible out of the box (Enter/Space on the
// summary). Server-rendered closed (mobile-first), opened after hydration on
// desktop widths. Done through the DOM rather than state, so there's no
// re-render; the cards sit far below the fold, so the late open causes no
// visible layout shift.
export function D1ValueCard({
  summary,
  children,
}: {
  summary: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (ref.current && window.matchMedia("(min-width: 768px)").matches) {
      ref.current.open = true;
    }
  }, []);

  return (
    <details
      ref={ref}
      className="group rounded-md border border-border bg-surface shadow-sm"
    >
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-md p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-6 [&::-webkit-details-marker]:hidden">
        {summary}
        <span
          aria-hidden="true"
          className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-text-muted transition-transform duration-200 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="border-t border-border px-5 pt-5 pb-6 sm:px-6">{children}</div>
    </details>
  );
}
