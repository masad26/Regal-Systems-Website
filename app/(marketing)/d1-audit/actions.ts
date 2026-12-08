"use server";

import { sendLeadEmail } from "@/lib/email/resend";
import { auditOffer } from "@/config/d1-audit";
import { BUYING_INSTALLS_OPTIONS } from "@/content/d1-audit";
import { leadContextLines } from "@/lib/analytics/lead-context-lines";

export type AuditRequestState = {
  status: "idle" | "success" | "error";
  error?: string;
  name?: string;
  game?: string;
  // Returned on success so the client can identify the lead in PostHog.
  email?: string;
  buyingInstalls?: string;
  gaveNotes?: boolean;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitAuditRequest(
  _prevState: AuditRequestState,
  formData: FormData,
): Promise<AuditRequestState> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();

  // Honeypot: real visitors never fill this field.
  if (field("company_website")) {
    return { status: "success", name: field("name"), game: field("game") };
  }

  const name = field("name");
  const email = field("email");
  const game = field("game");
  const buyingInstalls = field("buyingInstalls");
  const notes = field("notes");

  if (!name || !email || !game || !buyingInstalls) {
    return { status: "error", error: "Please fill in all required fields." };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", error: "Please enter a valid work email." };
  }
  try {
    const url = new URL(game);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
  } catch {
    return {
      status: "error",
      error: "Please enter your game's App Store or Google Play link.",
    };
  }
  if (!BUYING_INSTALLS_OPTIONS.includes(buyingInstalls)) {
    return { status: "error", error: "Please choose whether you're buying installs." };
  }

  try {
    await sendLeadEmail({
      to: auditOffer.contactEmail,
      subject: `D1 Audit request: ${name} (${email.split("@")[1]})`,
      replyTo: email,
      lines: [
        { label: "Name", value: name },
        { label: "Work email", value: email },
        { label: "Game link", value: game },
        { label: "Buying installs", value: buyingInstalls },
        { label: "Anything else", value: notes || "None" },
        ...leadContextLines(formData),
      ],
    });
  } catch {
    return {
      status: "error",
      error: `Something went wrong sending your details. Please email ${auditOffer.contactEmail} directly.`,
    };
  }

  return {
    status: "success",
    name,
    game,
    email,
    buyingInstalls,
    gaveNotes: Boolean(notes),
  };
}
