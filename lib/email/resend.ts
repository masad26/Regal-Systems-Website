import { Resend } from "resend";

// `|| ` (not `??`) on purpose: unset env vars come through as "" from a
// blank `KEY=` line in .env.local, which `??` would not fall back on.
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Regal Systems <onboarding@resend.dev>";
const TO_EMAIL = process.env.CONTACT_EMAIL_TO || "contact@regalsystemstech.com";

let client: Resend | null = null;

function getClient() {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set");
  }
  if (!client) {
    client = new Resend(process.env.RESEND_API_KEY);
  }
  return client;
}

export async function sendLeadEmail(params: {
  subject: string;
  replyTo: string;
  /** Overrides CONTACT_EMAIL_TO for this send (e.g. a page-specific inbox). */
  to?: string;
  lines: { label: string; value: string }[];
}) {
  const text = params.lines.map((l) => `${l.label}: ${l.value}`).join("\n");

  const { error } = await getClient().emails.send({
    from: FROM_EMAIL,
    to: params.to || TO_EMAIL,
    replyTo: params.replyTo,
    subject: params.subject,
    text,
  });

  if (error) {
    throw new Error(error.message);
  }
}
