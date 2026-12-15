"use client";

import { useActionState } from "react";
import { submitD1Fit, type D1FitState } from "@/app/(marketing)/d1-fix/actions";
import { BUYING_INSTALLS_OPTIONS } from "@/content/d1-fix";

const initialState: D1FitState = { status: "idle" };

const inputClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-text placeholder:text-text-faint focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 sm:text-sm";
const labelClass = "mb-1.5 block text-sm font-semibold";
const optional = (
  <span className="font-normal text-text-faint"> (optional)</span>
);

export function D1FitForm() {
  const [state, formAction, pending] = useActionState(submitD1Fit, initialState);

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
      data-event="d1_form_submit"
    >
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
          <label htmlFor="d1-name" className={labelClass}>
            Your name
          </label>
          <input
            id="d1-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="d1-email" className={labelClass}>
            Work email
          </label>
          <input
            id="d1-email"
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
          <label htmlFor="d1-studio" className={labelClass}>
            Studio name
          </label>
          <input
            id="d1-studio"
            name="studio"
            type="text"
            autoComplete="organization"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="d1-game" className={labelClass}>
            Game link: App Store or Google Play
          </label>
          <input
            id="d1-game"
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
          <label htmlFor="d1-retention" className={labelClass}>
            Day-1 retention on your main platform, %{optional}
          </label>
          <input
            id="d1-retention"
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
          <label htmlFor="d1-platform" className={labelClass}>
            Main platform and country{optional}
          </label>
          <input
            id="d1-platform"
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
        <label htmlFor="d1-notes" className={labelClass}>
          Anything else we should know?{optional}
        </label>
        <textarea id="d1-notes" name="notes" rows={4} className={inputClass} />
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {state.error}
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
