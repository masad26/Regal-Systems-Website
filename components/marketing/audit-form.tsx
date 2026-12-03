"use client";

import { useActionState, useEffect, useRef } from "react";
import posthog from "posthog-js";
import {
  submitAuditRequest,
  type AuditRequestState,
} from "@/app/(marketing)/d1-audit/actions";
import { BUYING_INSTALLS_OPTIONS } from "@/content/d1-audit";
import {
  LEAD_CONTEXT_FIELDS,
  fillLeadContext,
} from "@/lib/analytics/lead-context";
import { reportAuditRequest } from "@/lib/analytics/google-ads";

const initialState: AuditRequestState = { status: "idle" };

const inputClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-text placeholder:text-text-faint focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 sm:text-sm";
const labelClass = "mb-1.5 block text-sm font-semibold";
const optional = (
  <span className="font-normal text-text-faint"> (optional)</span>
);

export function AuditForm() {
  const [state, formAction, pending] = useActionState(
    submitAuditRequest,
    initialState,
  );
  const started = useRef(false);

  // Funnel end: fires only once the server accepted the request.
  useEffect(() => {
    if (state.status === "success" && state.email) reportAuditRequest();
    if (state.status === "success" && state.email && posthog.__loaded) {
      posthog.identify(state.email, { name: state.name, studio: state.studio });
      posthog.capture("audit_request_submitted", {
        buying_installs: state.buyingInstalls,
        gave_retention: state.gaveRetention,
      });
    }
    if (state.status === "error" && posthog.__loaded) {
      posthog.capture("audit_form_error", { error: state.error });
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-md border border-border bg-surface p-8 text-center"
      >
        <p className="text-lg leading-relaxed font-semibold text-pretty break-words">
          Thanks, {state.name}. We&rsquo;ll look at {state.game} and reply within
          one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="flex flex-col gap-5"
      data-event="audit_form_submit"
      onFocus={() => {
        // Funnel middle: first time the visitor clicks into any field.
        if (started.current) return;
        started.current = true;
        if (posthog.__loaded) posthog.capture("audit_form_started");
      }}
      onSubmitCapture={(e) => fillLeadContext(e.currentTarget)}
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
          <label htmlFor="audit-name" className={labelClass}>
            Your name
          </label>
          <input
            id="audit-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={`${inputClass} scroll-mt-36`}
          />
        </div>
        <div>
          <label htmlFor="audit-email" className={labelClass}>
            Work email
          </label>
          <input
            id="audit-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="audit-studio" className={labelClass}>
            Studio name
          </label>
          <input
            id="audit-studio"
            name="studio"
            type="text"
            autoComplete="organization"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="audit-game" className={labelClass}>
            Game link: App Store or Google Play
          </label>
          <input
            id="audit-game"
            name="game"
            type="url"
            inputMode="url"
            placeholder="https://"
            required
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="audit-retention" className={labelClass}>
            Day-1 retention on your main platform, %{optional}
          </label>
          <input
            id="audit-retention"
            name="retention"
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            step="0.1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="audit-platform" className={labelClass}>
            Main platform and country{optional}
          </label>
          <input
            id="audit-platform"
            name="platformCountry"
            type="text"
            placeholder="e.g. Android, US"
            className={inputClass}
          />
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>Are you buying installs right now?</legend>
        <div className="flex flex-wrap gap-2.5">
          {BUYING_INSTALLS_OPTIONS.map((option, i) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold"
            >
              <input
                type="radio"
                name="buyingInstalls"
                value={option}
                required={i === 0}
                className="accent-[var(--brand)]"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="audit-notes" className={labelClass}>
          Anything else we should know?{optional}
        </label>
        <textarea id="audit-notes" name="notes" rows={4} className={inputClass} />
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-gold px-7 py-3.5 text-base font-bold whitespace-nowrap text-gold-ink transition-transform duration-200 hover:-translate-y-px hover:shadow-lg focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Request my audit"}
      </button>
    </form>
  );
}
