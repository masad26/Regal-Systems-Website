"use server";

import { sendLeadEmail } from "@/lib/email/resend";
import { getOfferByKey, NOT_SURE } from "@/content/problem-offers";
import { leadContextLines } from "@/lib/analytics/lead-context-lines";

// Free project review: four fields since 2026-12-15 (name, email, the problem
// they're facing, optional details). The problem is one of the offers in
// content/problem-offers.ts, or "other" when they aren't sure.

export type EstimatorState = {
  status: "idle" | "success" | "error";
  /** Offer key the request was for, or NOT_SURE. */
  offer?: string;
  firstName?: string;
  error?: string;
};

export async function submitEstimatorRequest(
  _prevState: EstimatorState,
  formData: FormData,
): Promise<EstimatorState> {
  // Honeypot: real visitors never fill this field. Report success without
  // sending so bots don't learn the form is being filtered.
  if (formData.get("company_website")) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const problem = String(formData.get("problem") ?? "");
  const details = String(formData.get("details") ?? "").trim();

  if (!name || !email || !problem) {
    return { status: "error", error: "Please add your name, your email and the problem you're facing." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", error: "That email address doesn't look right. Please check it." };
  }

  const offer = getOfferByKey(problem);
  if (!offer && problem !== NOT_SURE) {
    return { status: "error", error: "Please pick the problem you're facing." };
  }

  try {
    await sendLeadEmail({
      subject: offer
        ? `New ${offer.entry.name} request: ${offer.shortName}`
        : "New project review request: not sure which offer",
      replyTo: email,
      lines: [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "Problem", value: offer ? offer.pain : "Something else, or not sure" },
        { label: "Offer", value: offer ? offer.entry.name : "Free project review" },
        { label: "Service", value: offer ? offer.serviceName : "-" },
        { label: "About the project", value: details || "-" },
        ...leadContextLines(formData),
      ],
    });
  } catch {
    return {
      status: "error",
      error:
        "Something went wrong sending your request. Please email contact@regalsystemstech.com directly.",
    };
  }

  return {
    status: "success",
    offer: offer ? offer.key : NOT_SURE,
    firstName: name.split(/\s+/)[0],
  };
}
