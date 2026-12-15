"use server";

import { sendLeadEmail } from "@/lib/email/resend";
import { getServiceLine } from "@/content/services";

export type EstimatorState = {
  status: "idle" | "success" | "error";
  service?: string;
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
  const company = String(formData.get("company") ?? "").trim();
  const lane = String(formData.get("lane") ?? "").trim();
  const serviceValue = String(formData.get("service") ?? "");
  const details = String(formData.get("details") ?? "").trim();
  const link = String(formData.get("link") ?? "").trim();

  if (!name || !email || !serviceValue || !details) {
    return { status: "error", error: "Please fill in all required fields." };
  }

  const service = getServiceLine(serviceValue);
  if (!service) {
    return { status: "error", error: "Please choose a valid service." };
  }

  try {
    await sendLeadEmail({
      subject: `New project review request: ${service.label}`,
      replyTo: email,
      lines: [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "Company", value: company || "-" },
        { label: "Lane", value: lane || "-" },
        { label: "Service", value: service.label },
        { label: "Project details", value: details },
        { label: "Build / repo / store link", value: link || "-" },
      ],
    });
  } catch {
    return {
      status: "error",
      error:
        "Something went wrong sending your request. Please email contact@regalsystemstech.com directly.",
    };
  }

  return { status: "success", service: service.value };
}
