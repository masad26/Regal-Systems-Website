"use server";

import { sendLeadEmail } from "@/lib/email/resend";
import { auditOffer } from "@/config/d1-audit";
import { leadContextLines } from "@/lib/analytics/lead-context-lines";

export type AuditRequestState = {
  status: "idle" | "success" | "error";
  error?: string;
  // Returned on success so the client can identify the lead in PostHog, and
  // on error so the form can put the typed address back.
  email?: string;
  gameLive?: boolean;
  payingInstalls?: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitAuditRequest(
  _prevState: AuditRequestState,
  formData: FormData,
): Promise<AuditRequestState> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();

  const email = field("email");
  const gameLive = formData.get("gameLive") === "yes";
  const payingInstalls = formData.get("payingInstalls") === "yes";

  // Honeypot: real visitors never fill this field.
  if (field("company_website")) {
    return { status: "success", email };
  }

  if (!EMAIL_RE.test(email)) {
    return {
      status: "error",
      error: "Please enter a valid email so we can reply.",
      email,
      gameLive,
      payingInstalls,
    };
  }

  try {
    await sendLeadEmail({
      to: auditOffer.contactEmail,
      subject: `Day One Fix List request: ${email.split("@")[1]}`,
      replyTo: email,
      lines: [
        { label: "Email", value: email },
        { label: "Game is live", value: gameLive ? "Yes" : "No" },
        { label: "Paying for installs", value: payingInstalls ? "Yes" : "No" },
        ...leadContextLines(formData),
      ],
    });
  } catch {
    return {
      status: "error",
      error: `Something went wrong sending your details. Please email ${auditOffer.contactEmail} directly.`,
      email,
      gameLive,
      payingInstalls,
    };
  }

  return { status: "success", email, gameLive, payingInstalls };
}
