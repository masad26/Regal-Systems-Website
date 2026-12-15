"use client";

import { useActionState } from "react";
import {
  submitPuzzleContact,
  type PuzzleContactState,
} from "@/app/(marketing)/puzzle/actions";
import { PUZZLE_REASONS } from "@/content/puzzle";

const initialState: PuzzleContactState = { status: "idle" };

const inputClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-faint focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2";

export function PuzzleContactForm() {
  const [state, formAction, pending] = useActionState(
    submitPuzzleContact,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-md border border-border bg-surface p-8 text-center">
        <p className="mb-2.5 text-xl font-bold tracking-tight">
          Message received
        </p>
        <p className="text-[0.95rem] leading-relaxed text-text-muted">
          We&rsquo;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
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
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
            Name
          </label>
          <input id="name" name="name" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
            Email
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="reason" className="mb-1.5 block text-sm font-semibold">
          I&rsquo;m reaching out about...
        </label>
        <select id="reason" name="reason" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a reason
          </option>
          {PUZZLE_REASONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} className={inputClass} />
      </div>

      {state.status === "error" && (
        <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center justify-center gap-2 rounded-[3px] bg-gold-cta px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-gold-cta-ink transition-transform duration-200 hover:-translate-y-px hover:shadow-lg focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
