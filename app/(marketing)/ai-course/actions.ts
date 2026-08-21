"use server";

import { sendLeadEmail } from "@/lib/email/resend";
import { courseBatches } from "@/content/ai-course";

export type AiCourseState = {
  status: "idle" | "success" | "error";
  error?: string;
};

export async function submitAiCourseApplication(
  _prevState: AiCourseState,
  formData: FormData,
): Promise<AiCourseState> {
  // Honeypot: real visitors never fill this field. Report success without
  // sending so bots don't learn the form is being filtered.
  if (formData.get("company_website")) {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const batchId = String(formData.get("batch") ?? "");
  const hasLaptop = formData.get("hasLaptop") === "on";
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !phone || !batchId) {
    return { status: "error", error: "Please fill in all required fields." };
  }

  const batch = courseBatches.find((b) => b.id === batchId);
  if (!batch) {
    return { status: "error", error: "Please choose a valid batch." };
  }

  if (!hasLaptop) {
    return {
      status: "error",
      error: "A laptop is required for this course. Please confirm you have access to one.",
    };
  }

  try {
    await sendLeadEmail({
      subject: `New AI Course application from ${name}`,
      replyTo: email,
      lines: [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "Phone", value: phone },
        { label: "Preferred batch", value: `${batch.day} ${batch.startTime} - ${batch.endTime}` },
        { label: "Has laptop", value: "Yes" },
        { label: "Message", value: message || "-" },
      ],
    });
  } catch {
    return {
      status: "error",
      error:
        "Something went wrong sending your application. Please email contact@regalsystemstech.com directly.",
    };
  }

  return { status: "success" };
}
