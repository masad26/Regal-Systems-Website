"use server";

import { sendLeadEmail } from "@/lib/email/resend";
import { PUZZLE_REASONS } from "@/content/puzzle";

export type PuzzleContactState = {
  status: "idle" | "success" | "error";
  error?: string;
};

export async function submitPuzzleContact(
  _prevState: PuzzleContactState,
  formData: FormData,
): Promise<PuzzleContactState> {
  // Honeypot: real visitors never fill this field.
  if (formData.get("company_website")) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const reasonValue = String(formData.get("reason") ?? "");

  if (!name || !email || !message || !reasonValue) {
    return { status: "error", error: "Please fill in all required fields." };
  }

  const reason = PUZZLE_REASONS.find((r) => r.value === reasonValue);
  if (!reason) {
    return { status: "error", error: "Please choose a valid reason for reaching out." };
  }

  try {
    await sendLeadEmail({
      subject: `New puzzle page inquiry from ${name}`,
      replyTo: email,
      lines: [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "Reaching out about", value: reason.label },
        { label: "Message", value: message },
      ],
    });
  } catch {
    return {
      status: "error",
      error:
        "Something went wrong sending your message. Please email contact@regalsystemstech.com directly.",
    };
  }

  return { status: "success" };
}
