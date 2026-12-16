"use client";

import { useActionState, useEffect, useState } from "react";
import posthog from "posthog-js";
import {
  submitEstimatorRequest,
  type EstimatorState,
} from "@/app/(marketing)/estimator/actions";
import { NOT_SURE, getOfferByKey, getOffersByLane } from "@/content/problem-offers";
import { reportReviewRequest } from "@/lib/analytics/google-ads";
import { LEAD_CONTEXT_FIELDS, fillLeadContext } from "@/lib/analytics/lead-context";

// Free project review form: name, email, the problem they're facing (one of
// our offers), and optional details. Picking a problem shows what its free
// first step contains, and the button names it.

const initialState: EstimatorState = { status: "idle" };

const inputClass =
  "w-full rounded-lg border border-border bg-bg px-4 py-3 text-[0.95rem] text-text transition-colors placeholder:text-text-faint hover:border-text-faint focus-visible:border-gold focus-visible:outline-2 focus-visible:outline-gold/40 focus-visible:outline-offset-1";

const labelClass = "mb-1.5 block text-sm font-semibold";

const groups = [
  { label: "Making a game", offers: getOffersByLane("game") },
  { label: "Building an app or startup", offers: getOffersByLane("startup") },
];

const freeName = (name: string) => name.replace(/^Free /, "free ");

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-4 w-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

function Success({ state }: { state: EstimatorState }) {
  const offer = state.offer ? getOfferByKey(state.offer) : undefined;
  const what = offer ? `Your ${freeName(offer.entry.name)}` : "Your free project review";
  return (
    <div className="relative py-6 text-center" role="status">
      <div className="relative mx-auto mb-6 h-20 w-20">
        {/* A small burst of gold around the tick. */}
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="confetti absolute top-1/2 left-1/2 h-2 w-2 rounded-full bg-gold-cta"
            style={{ "--angle": `${i * 30}deg`, animationDelay: `${(i % 3) * 60}ms` } as React.CSSProperties}
          />
        ))}
        <span className="pop-in relative flex h-20 w-20 items-center justify-center rounded-full bg-gold-cta text-gold-cta-ink shadow-[0_0_40px_-6px_color-mix(in_srgb,var(--gold-cta)_80%,transparent)]">
          <Check className="h-9 w-9" />
        </span>
      </div>
      <p className="mb-2 text-2xl font-bold tracking-tight">
        Got it{state.firstName ? `, ${state.firstName}` : ""}!
      </p>
      <p className="mx-auto mb-7 max-w-sm leading-relaxed text-text-muted">
        {what} is on its way. You&rsquo;ll have it in your inbox within 24 hours.
      </p>
      <ol className="mx-auto flex max-w-sm flex-col gap-3 text-left text-sm">
        {[
          ["Now", "We read what you sent and look at the project."],
          ["Within 24 hours", `${what} arrives by email, in writing.`],
          ["Then", "You decide. No sales call, and it's yours to keep either way."],
        ].map(([when, text]) => (
          <li key={when} className="flex gap-3 rounded-lg border border-border bg-bg p-3.5">
            <span className="w-24 shrink-0 font-mono text-[0.72rem] font-semibold text-gold-text uppercase">{when}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function EstimatorForm({ initialOffer }: { initialOffer?: string }) {
  const [state, formAction, pending] = useActionState(submitEstimatorRequest, initialState);
  const [problem, setProblem] = useState(initialOffer ?? "");
  const offer = getOfferByKey(problem);

  // Fires only once the server has accepted the request: a Google Ads
  // conversion (if the visitor allows tracking) and a PostHog event.
  useEffect(() => {
    if (state.status === "success" && state.offer) {
      reportReviewRequest();
      if (posthog.__loaded) posthog.capture("review_request_submitted", { offer: state.offer });
    }
    if (state.status === "error" && state.error && posthog.__loaded) {
      posthog.capture("review_form_error", { error: state.error });
    }
  }, [state]);

  if (state.status === "success") return <Success state={state} />;

  const buttonLabel = offer
    ? `Get my ${freeName(offer.entry.name)}`
    : "Get my free project review";

  return (
    <form
      action={formAction}
      onSubmit={(e) => fillLeadContext(e.currentTarget)}
      className="flex flex-col gap-5"
    >
      {/* Where this visitor first came from, for the lead email. */}
      {LEAD_CONTEXT_FIELDS.map((name) => (
        <input key={name} type="hidden" name={name} defaultValue="" />
      ))}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="problem" className={labelClass}>
          What problem are you facing?
        </label>
        <div className="relative">
          <select
            id="problem"
            name="problem"
            required
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            className={`${inputClass} appearance-none pr-10 ${problem ? "" : "text-text-faint"}`}
          >
            <option value="" disabled>
              Pick the one that sounds like you
            </option>
            {groups.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.offers.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.pain.replace(/\.$/, "")}
                  </option>
                ))}
              </optgroup>
            ))}
            <optgroup label="Other">
              <option value={NOT_SURE}>Something else, or I&rsquo;m not sure</option>
            </optgroup>
          </select>
          <svg viewBox="0 0 12 12" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 h-3 w-3 -translate-y-1/2 text-text-muted" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
          </svg>
        </div>

        {/* What the chosen free first step contains. */}
        {problem && (
          <div key={problem} className="menu-in mt-3 rounded-lg border border-gold/40 bg-gold-soft p-4" aria-live="polite">
            <p className="mb-2.5 flex items-center justify-between gap-3 text-sm font-semibold">
              <span>{offer ? offer.entry.name : "Free project review"}</span>
              <span className="rounded-full bg-gold-cta px-2 py-0.5 font-mono text-[0.68rem] font-bold text-gold-cta-ink">$0 · 24h</span>
            </p>
            <ul className="flex flex-col gap-1.5">
              {(offer
                ? offer.entry.get
                : ["Where the project stands, in plain English", "What we'd do about it", "A fixed quote and a timeline"]
              ).map((g) => (
                <li key={g} className="flex gap-2 text-[0.85rem] leading-snug text-text">
                  <Check className="mt-0.5 text-gold-text" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="details" className={labelClass}>
          Anything you want to share about the project?{" "}
          <span className="font-normal text-text-faint">(optional)</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={4}
          placeholder="Where it's stuck, a link to a build, repo or store page, a deadline... Mention an NDA and we'll sign one first."
          className={`${inputClass} resize-y`}
        />
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        data-event="review_form_submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold-cta px-6 py-4 text-base font-bold text-gold-cta-ink shadow-[0_6px_24px_-6px_color-mix(in_srgb,var(--gold-cta)_70%,transparent)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_-6px_color-mix(in_srgb,var(--gold-cta)_80%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:translate-y-0 disabled:opacity-70"
      >
        {pending ? (
          <>
            <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-gold-cta-ink/30 border-t-gold-cta-ink" />
            Sending...
          </>
        ) : (
          <>
            {buttonLabel}
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </>
        )}
      </button>

      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-text-muted">
        <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-gold-text" />Free</span>
        <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-gold-text" />No sales call</span>
        <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-gold-text" />NDA on request</span>
        <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-gold-text" />No spam, ever</span>
      </p>
    </form>
  );
}
