"use client";

import { useActionState } from "react";
import {
  submitEstimatorRequest,
  type EstimatorState,
} from "@/app/(marketing)/estimator/actions";
import { serviceLines, getServiceLine, type BillingType } from "@/content/services";

const initialState: EstimatorState = { status: "idle" };

const inputClass =
  "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-faint focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2";

const CONFIRMATION: Record<BillingType, (priceNote: string) => string> = {
  hourly: (p) =>
    `That service line runs ${p}. We've got your project details and will follow up within 24 hours with a scoped plan.`,
  tiered: (p) =>
    `That service is priced in tiers, ${p.toLowerCase()}, depending on scope (see the full breakdown on /pricing). We've got your project details and will follow up within 24 hours to confirm the right tier.`,
  flat: (p) =>
    `That service runs ${p}. We've got your project details and will follow up within 24 hours to confirm scope.`,
  custom: () =>
    "That service is custom-quoted based on your requirements. We've got your project details and will follow up within 24 hours with a tailored estimate.",
  free: () =>
    "That's a free service. We've got your requirements and will send a detailed report within 24 hours.",
};

export function EstimatorForm({ initialService }: { initialService?: string }) {
  const [state, formAction, pending] = useActionState(
    submitEstimatorRequest,
    initialState,
  );

  if (state.status === "success") {
    const service = state.service ? getServiceLine(state.service) : undefined;
    const message = service
      ? CONFIRMATION[service.billing](service.priceNote)
      : "We've got your request and will follow up within 24 hours.";

    return (
      <div className="rounded-md border border-border bg-surface p-8 text-center">
        <p className="mb-2.5 text-xl font-bold tracking-tight">
          Request received
        </p>
        <p className="text-[0.95rem] leading-relaxed text-text-muted">
          {message}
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
        <label htmlFor="company" className="mb-1.5 block text-sm font-semibold">
          Company <span className="font-normal text-text-faint">(optional)</span>
        </label>
        <input id="company" name="company" type="text" className={inputClass} />
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Lane</legend>
        <div className="flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm text-text-muted">
            <input type="radio" name="lane" value="Game Development" defaultChecked />
            Game Development
          </label>
          <label className="flex items-center gap-2 text-sm text-text-muted">
            <input type="radio" name="lane" value="Startup Product" />
            Startup Product
          </label>
        </div>
      </fieldset>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-semibold">
          Service
        </label>
        <select id="service" name="service" required defaultValue={initialService ?? ""} className={inputClass}>
          <option value="" disabled>
            Select a service
          </option>
          {serviceLines.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="details" className="mb-1.5 block text-sm font-semibold">
          Where is your project now, and where is it stuck?
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="link" className="mb-1.5 block text-sm font-semibold">
          Build, repo or store link{" "}
          <span className="font-normal text-text-faint">(optional)</span>
        </label>
        <input
          id="link"
          name="link"
          type="text"
          inputMode="url"
          placeholder="TestFlight, Play Store, GitHub, Drive..."
          className={inputClass}
        />
      </div>

      {state.status === "error" && (
        <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center justify-center gap-2 rounded-[3px] bg-gold-cta px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-gold-cta-ink transition-transform duration-200 hover:-translate-y-px hover:shadow-lg focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Get my free review"}
      </button>

      <p className="text-center text-xs text-text-muted">
        NDA available on request. Mention it above and we&rsquo;ll sign one
        before you share any code or builds.
      </p>
    </form>
  );
}
