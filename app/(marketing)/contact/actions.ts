"use server";

import { sendLeadEmail } from "@/lib/email/resend";

export type ContactState = {
  status: "idle" | "success" | "error";
  error?: string;
};

export async function submitContactRequest(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real visitors never fill this field.
  if (formData.get("company_website")) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { status: "error", error: "Please fill in all required fields." };
  }

  try {
    await sendLeadEmail({
      subject: `New contact form message from ${name}`,
      replyTo: email,
      lines: [
        { label: "Name", value: name },
        { label: "Email", value: email },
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
