"use client";

import { useActionState, useEffect } from "react";
import posthog from "posthog-js";
import {
  submitSaleSignup,
  type SaleSignupState,
} from "@/app/(marketing)/new-year-sale/actions";
import { reportReviewRequest } from "@/lib/analytics/google-ads";
import { LEAD_CONTEXT_FIELDS, fillLeadContext } from "@/lib/analytics/lead-context";

const initialState: SaleSignupState = { status: "idle" };

const inputClass =
  "w-full rounded-lg border border-border bg-bg px-4 py-3 text-[0.95rem] text-text transition-colors placeholder:text-text-faint hover:border-text-faint focus-visible:border-gold focus-visible:outline-2 focus-visible:outline-gold/40 focus-visible:outline-offset-1";

const labelClass = "mb-1.5 block text-sm font-semibold";

export function NewYearSaleForm() {
  const [state, formAction, pending] = useActionState(submitSaleSignup, initialState);

  // Counted only once the signup email was really sent. Same Google Ads
  // conversion as the free project review.
  useEffect(() => {
    if (state.status === "success" && state.sent) {
      reportReviewRequest();
      if (posthog.__loaded) posthog.capture("sale_signup_submitted");
    }
    if (state.status === "error" && posthog.__loaded) {
      posthog.capture("sale_form_error", { error: state.error });
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="py-8 text-center">
        <p className="mb-3 text-2xl font-bold tracking-tight">
          Signup received{state.firstName ? `, ${state.firstName}` : ""}!
        </p>
        <p className="mx-auto max-w-sm leading-relaxed text-text-muted">
          Spots go in the order signups arrive. We&rsquo;ll email you within 24 hours to
          tell you if you got one and what happens first. There&rsquo;s nothing to pay.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={(e) => fillLeadContext(e.currentTarget)}
      className="flex flex-col gap-5"
    >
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
          <input id="name" name="name" type="text" autoComplete="name" required defaultValue={state.values?.name} className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="game" className={labelClass}>Link to your game</label>
        <input id="game" name="game" type="text" required defaultValue={state.values?.game} placeholder="Store page, build, video or repo" className={inputClass} />
      </div>

      <div>
        <label htmlFor="details" className={labelClass}>
          Anything we should know? <span className="font-normal text-text-faint">(optional)</span>
        </label>
        <textarea id="details" name="details" rows={3} defaultValue={state.values?.details} placeholder="What you need most, or what's stuck" className={`${inputClass} resize-y`} />
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        data-event="sale_form_submit"
        className="inline-flex w-full items-center justify-center rounded-lg bg-gold-cta px-6 py-4 text-base font-bold text-gold-cta-ink transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:translate-y-0 disabled:opacity-70"
      >
        {pending ? "Sending..." : "Claim my free spot"}
      </button>
      <p className="text-center text-xs text-text-muted">No card needed. NDA on request.</p>
    </form>
  );
}
