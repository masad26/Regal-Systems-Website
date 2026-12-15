"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import posthog from "posthog-js";
import {
  submitAuditRequest,
  type AuditRequestState,
} from "@/app/(marketing)/d1-audit/actions";
import {
  LEAD_CONTEXT_FIELDS,
  fillLeadContext,
} from "@/lib/analytics/lead-context";
import { reportAuditRequest } from "@/lib/analytics/google-ads";

const initialState: AuditRequestState = { status: "idle" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-text placeholder:text-text-faint focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400 sm:text-sm";
const checkClass =
  "flex flex-1 cursor-pointer items-center gap-2.5 rounded-md border border-border bg-surface px-4 py-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold";

function trackError(error: string) {
  if (posthog.__loaded) posthog.capture("audit_form_error", { error });
}

export function AuditForm() {
  const [state, formAction, pending] = useActionState(
    submitAuditRequest,
    initialState,
  );
  const [clientError, setClientError] = useState<string | null>(null);
  const started = useRef(false);
  const emailRef = useRef<HTMLInputElement>(null);

  const error = clientError ?? (state.status === "error" ? state.error : null);

  // Funnel end: fires only once the server accepted the request.
  useEffect(() => {
    if (state.status === "success" && state.email) reportAuditRequest();
    if (state.status === "success" && state.email && posthog.__loaded) {
      posthog.identify(state.email);
      posthog.capture("audit_request_submitted", {
        game_live: state.gameLive,
        buying_installs: state.payingInstalls ? "Yes" : "No",
      });
    }
    if (state.status === "error" && state.error) trackError(state.error);
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-md border border-border bg-surface p-8 text-center"
      >
        <p className="text-lg leading-relaxed font-semibold text-pretty break-words">
          Thanks. We&rsquo;ll email {state.email} within one business day to
          get your game link and next steps.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      // Our own check below replaces the browser's validation bubble, which
      // some in-app browsers never show and which can sit under the sticky
      // header, so the button looked like it did nothing.
      noValidate
      className="flex flex-col gap-5"
      onInput={() => {
        if (clientError) setClientError(null);
        // Funnel middle: first character typed or box ticked. Not on focus,
        // because on phones a stray tap or a scroll-to-form button focuses a
        // field without any intent to fill it in.
        if (started.current) return;
        started.current = true;
        if (posthog.__loaded) posthog.capture("audit_form_started");
      }}
      onSubmit={(e) => {
        const email = emailRef.current?.value.trim() ?? "";
        if (!EMAIL_RE.test(email)) {
          e.preventDefault();
          const message = email
            ? "That email doesn't look right. Please check it."
            : "Please enter your email so we can reply.";
          setClientError(message);
          trackError(message);
          emailRef.current?.focus();
          return;
        }
        setClientError(null);
        fillLeadContext(e.currentTarget);
      }}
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

      <div>
        <label htmlFor="audit-email" className="mb-1.5 block text-sm font-semibold">
          Your email
        </label>
        <input
          ref={emailRef}
          id="audit-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@studio.com"
          defaultValue={state.email ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "audit-error" : undefined}
          className={`${inputClass} scroll-mt-36`}
        />
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label className={checkClass}>
          <input
            type="checkbox"
            name="gameLive"
            value="yes"
            defaultChecked={state.gameLive}
            className="size-4 accent-[var(--brand)]"
          />
          My game is live
        </label>
        <label className={checkClass}>
          <input
            type="checkbox"
            name="payingInstalls"
            value="yes"
            defaultChecked={state.payingInstalls}
            className="size-4 accent-[var(--brand)]"
          />
          I&rsquo;m paying for installs
        </label>
      </div>

      {error && (
        <p
          id="audit-error"
          role="alert"
          className="text-sm font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-gold-cta px-7 py-3.5 text-base font-bold whitespace-nowrap text-gold-cta-ink transition-transform duration-200 hover:-translate-y-px hover:shadow-lg focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send my game"}
      </button>
    </form>
  );
}
