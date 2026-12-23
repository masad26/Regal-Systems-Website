"use server";

import { getSale } from "@/config/new-year-sale";
import { sendLeadEmail } from "@/lib/email/resend";
import { leadContextLines } from "@/lib/analytics/lead-context-lines";

type Values = { name: string; email: string; game: string; details: string };

export type SaleSignupState = {
  status: "idle" | "success" | "error";
  /** True only when an email was really sent (false for the honeypot). */
  sent?: boolean;
  firstName?: string;
  error?: string;
  /** Sent back on an error so the visitor doesn't have to retype anything. */
  values?: Values;
};

export async function submitSaleSignup(
  _prevState: SaleSignupState,
  formData: FormData,
): Promise<SaleSignupState> {
  // Honeypot: report success without sending, as on /estimator.
  if (formData.get("company_website")) return { status: "success" };

  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values: Values = {
    name: get("name"),
    email: get("email"),
    game: get("game"),
    details: get("details"),
  };
  const fail = (error: string): SaleSignupState => ({ status: "error", error, values });

  // The page may have been open since before the last spot went.
  const sale = getSale();
  if (sale.status !== "open") {
    return fail("Sorry, the sale has just closed. You can still get a free project review.");
  }
  if (!values.name || !values.email || !values.game) {
    return fail("Please add your name, your email and a link to your game.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return fail("That email address doesn't look right. Please check it.");
  }

  try {
    await sendLeadEmail({
      subject: "New Year Flash Sale signup",
      replyTo: values.email,
      lines: [
        { label: "Name", value: values.name },
        { label: "Email", value: values.email },
        { label: "Game", value: values.game },
        { label: "Anything else", value: values.details || "-" },
        {
          label: "Counter on the page",
          value: `${sale.taken} of ${sale.total} (update SIGNUPS_DONE in config/new-year-sale.ts)`,
        },
        ...leadContextLines(formData),
      ],
    });
  } catch {
    return fail(
      "Something went wrong sending your signup. Please email contact@regalsystemstech.com directly.",
    );
  }

  return { status: "success", sent: true, firstName: values.name.split(/\s+/)[0] };
}
