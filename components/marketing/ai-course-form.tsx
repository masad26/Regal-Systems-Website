"use client";

import { useActionState } from "react";
import {
  submitAiCourseApplication,
  type AiCourseState,
} from "@/app/(marketing)/ai-course/actions";
import { courseBatches } from "@/content/ai-course";

const initialState: AiCourseState = { status: "idle" };

const inputClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-faint focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2";

export function AiCourseForm() {
  const [state, formAction, pending] = useActionState(
    submitAiCourseApplication,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-md border border-border bg-surface p-8 text-center">
        <p className="mb-2.5 text-xl font-bold tracking-tight">
          Application received
        </p>
        <p className="text-[0.95rem] leading-relaxed text-text-muted">
          We&rsquo;ll follow up to confirm your seat and share payment and
          location details. Seats are limited, so early applications are
          prioritized.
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
        <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
          Phone / WhatsApp
        </label>
        <input id="phone" name="phone" type="tel" required className={inputClass} />
      </div>

      <div>
        <label htmlFor="batch" className="mb-1.5 block text-sm font-semibold">
          Preferred batch
        </label>
        <select id="batch" name="batch" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a batch
          </option>
          {courseBatches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.day} {b.startTime} - {b.endTime}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-start gap-2.5 text-sm text-text-muted">
        <input
          type="checkbox"
          name="hasLaptop"
          required
          className="mt-0.5 h-4 w-4 rounded border-border accent-gold"
        />
        I have access to a laptop for the course
      </label>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          Anything else we should know?{" "}
          <span className="font-normal text-text-faint">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={4} className={inputClass} />
      </div>

      {state.status === "error" && (
        <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center justify-center gap-2 rounded-[3px] bg-gold-cta px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-gold-cta-ink transition-transform duration-200 hover:-translate-y-px hover:shadow-lg focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Apply for a seat"}
      </button>
    </form>
  );
}
