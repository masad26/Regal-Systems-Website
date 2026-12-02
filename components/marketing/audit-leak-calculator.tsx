"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import posthog from "posthog-js";

// Defaults reproduce the worked example the page used to show as static copy:
// 100,000 installs at $0.50, 5 points below target = ~5,000 players, ~$2,500/month.
const DEFAULTS = { installs: "100000", cpi: "0.50", current: "30", target: "35" };

type Field = keyof typeof DEFAULTS;

const RULES: Record<Field, { min: number; max: number; message: string }> = {
  installs: { min: 1, max: 100_000_000, message: "Enter installs between 1 and 100,000,000." },
  cpi: { min: 0.01, max: 100, message: "Enter a cost between $0.01 and $100." },
  current: { min: 0, max: 100, message: "Enter a percentage between 0 and 100." },
  target: { min: 0, max: 100, message: "Enter a percentage between 0 and 100." },
};

const WEEKS_PER_MONTH = 52 / 12;

function parse(field: Field, raw: string): number | null {
  const n = Number(raw.replace(/,/g, "").trim());
  if (raw.trim() === "" || !Number.isFinite(n)) return null;
  const { min, max } = RULES[field];
  return n >= min && n <= max ? n : null;
}

const whole = (n: number) => Math.round(n).toLocaleString("en-US");
const money = (n: number) =>
  `$${n.toLocaleString("en-US", n < 100 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 })}`;

const inputClass =
  "w-full rounded-md border border-white/25 bg-white/10 px-3 py-2.5 font-mono text-base text-inherit placeholder:text-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dcb56c] aria-[invalid=true]:border-red-300 dark:border-border dark:bg-surface dark:placeholder:text-text-faint dark:aria-[invalid=true]:border-red-400";

export function AuditLeakCalculator({ auditPrice }: { auditPrice: number }) {
  const uid = useId();
  const [values, setValues] = useState(DEFAULTS);
  // Analytics: one event the first time a visitor changes any number.
  const used = useRef(false);

  const parsed = {
    installs: parse("installs", values.installs),
    cpi: parse("cpi", values.cpi),
    current: parse("current", values.current),
    target: parse("target", values.target),
  };
  const allValid = Object.values(parsed).every((v) => v !== null);

  let result: ReactNode;
  if (!allValid) {
    result = (
      <p className="text-sm opacity-80">Fill in all four fields with valid numbers to see your result.</p>
    );
  } else {
    const { installs, cpi, current, target } = parsed as Record<Field, number>;
    const gap = target - current;

    if (gap <= 0) {
      result = (
        <p className="leading-relaxed">
          Your day one already meets your target, so there&rsquo;s no day-one
          leak to price here. If players leave later in the first week or
          month, that needs a different fix than this audit.
        </p>
      );
    } else {
      const players = (installs * gap) / 100;
      const monthly = players * cpi;
      const yearly = monthly * 12;
      const weeklyLeak = monthly / WEEKS_PER_MONTH;
      const auditWeeks = auditPrice / weeklyLeak;

      let payback: string;
      if (auditWeeks < 1 / 7) payback = "The audit costs less than one day of that leak.";
      else if (auditWeeks < 1) payback = `The audit costs about ${Math.max(1, Math.round(auditWeeks * 7))} day${Math.round(auditWeeks * 7) === 1 ? "" : "s"} of that leak.`;
      else if (auditWeeks <= 52) payback = `The audit costs about ${Math.round(auditWeeks)} week${Math.round(auditWeeks) === 1 ? "" : "s"} of that leak.`;
      else payback = "At this scale, the audit costs more than a year of the leak. It may not be worth it for you yet.";

      result = (
        <div aria-live="polite">
          <dl className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-white/15 dark:bg-border">
            <div className="bg-[#2a3459] p-4 dark:bg-bg">
              <dt className="mb-1 text-xs opacity-75">Extra paid players lost on day one, per month</dt>
              <dd className="font-mono text-xl font-bold sm:text-2xl">{whole(players)}</dd>
            </div>
            <div className="bg-[#2a3459] p-4 dark:bg-bg">
              <dt className="mb-1 text-xs opacity-75">Ad spend on those players, per month</dt>
              <dd className="font-mono text-xl font-bold text-[#dcb56c] sm:text-2xl">{money(monthly)}</dd>
            </div>
            <div className="col-span-2 bg-[#2a3459] p-4 dark:bg-bg">
              <dt className="mb-1 text-xs opacity-75">Over a year</dt>
              <dd className="font-mono text-xl font-bold sm:text-2xl">{money(yearly)}</dd>
            </div>
          </dl>
          <p className="mb-2 font-mono text-xs leading-relaxed opacity-75">
            {whole(installs)} installs × {gap.toLocaleString("en-US", { maximumFractionDigits: 2 })} points ={" "}
            {whole(players)} players × {money(cpi)} = {money(monthly)}
          </p>
          <p className="font-semibold">{payback}</p>
        </div>
      );
    }
  }

  const field = (name: Field, label: string, hint: string, props: { prefix?: string; suffix?: string; step: string }) => {
    const id = `${uid}-${name}`;
    const invalid = parse(name, values[name]) === null;
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
          {label}
        </label>
        <div className="relative">
          {props.prefix && (
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono opacity-60">
              {props.prefix}
            </span>
          )}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={RULES[name].min}
            max={RULES[name].max}
            step={props.step}
            value={values[name]}
            onChange={(e) => {
              if (!used.current) {
                used.current = true;
                if (posthog.__loaded) posthog.capture("audit_calculator_used", { field: name });
              }
              setValues((v) => ({ ...v, [name]: e.target.value }));
            }}
            aria-invalid={invalid}
            aria-describedby={`${id}-hint`}
            className={`${inputClass} ${props.prefix ? "pl-7" : ""} ${props.suffix ? "pr-8" : ""}`}
          />
          {props.suffix && (
            <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono opacity-60">
              {props.suffix}
            </span>
          )}
        </div>
        <p id={`${id}-hint`} className={`mt-1 text-xs ${invalid ? "font-semibold text-red-200 dark:text-red-400" : "opacity-65"}`}>
          {invalid ? RULES[name].message : hint}
        </p>
      </div>
    );
  };

  return (
    <div className="rounded-md border border-white/15 bg-white/5 p-6 sm:p-8 dark:border-border dark:bg-bg">
      <h3 className="mb-1 font-mono text-xs font-semibold tracking-[0.1em] text-[#dcb56c] uppercase">
        Calculate your day-one leak
      </h3>
      <p className="mb-6 text-sm opacity-75">Use your own numbers. Nothing you type leaves this page.</p>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        {field("installs", "Paid installs per month", "New installs you buy each month", { step: "1000" })}
        {field("cpi", "Cost per install", "Average across your campaigns", { prefix: "$", step: "0.01" })}
        {field("current", "Your day-1 retention", "From your analytics", { suffix: "%", step: "0.1" })}
        {field("target", "Target day-1 retention", "e.g. what the top games in your subgenre reach", { suffix: "%", step: "0.1" })}
      </div>

      <div className="border-t border-white/15 pt-5 dark:border-border">{result}</div>

      <button
        type="button"
        onClick={() => setValues(DEFAULTS)}
        className="mt-4 text-xs font-semibold underline underline-offset-4 opacity-75 hover:opacity-100"
      >
        Reset to example
      </button>
    </div>
  );
}
