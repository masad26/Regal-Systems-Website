"use server";

import { sendLeadEmail } from "@/lib/email/resend";
import { d1Offer, spotsFilled } from "@/config/d1-offer";
import { BUYING_INSTALLS_OPTIONS } from "@/content/d1-fix";

export type D1FitState = {
  status: "idle" | "success" | "error";
  error?: string;
  name?: string;
  game?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitD1Fit(
  _prevState: D1FitState,
  formData: FormData,
): Promise<D1FitState> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();

  // Honeypot: real visitors never fill this field.
  if (field("company_website")) {
    return { status: "success", name: field("name"), game: field("game") };
  }

  const name = field("name");
  const email = field("email");
  const studio = field("studio");
  const game = field("game");
  const retention = field("retention");
  const platformCountry = field("platformCountry");
  const buyingInstalls = field("buyingInstalls");
  const notes = field("notes");

  if (!name || !email || !studio || !game || !buyingInstalls) {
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
  if (retention) {
    const n = Number(retention);
    if (!Number.isFinite(n) || n < 0 || n > 100) {
      return {
        status: "error",
        error: "Day-1 retention should be a percentage between 0 and 100.",
      };
    }
  }
  if (!BUYING_INSTALLS_OPTIONS.includes(buyingInstalls)) {
    return { status: "error", error: "Please choose whether you're buying installs." };
  }

  try {
    await sendLeadEmail({
      to: d1Offer.contactEmail,
      subject: `${spotsFilled() ? "D1 Fix waitlist" : "D1 Fix fit check"}: ${studio} (${name})`,
      replyTo: email,
      lines: [
        { label: "Name", value: name },
        { label: "Work email", value: email },
        { label: "Studio", value: studio },
        { label: "Game link", value: game },
        { label: "Day-1 retention (%)", value: retention || "Not given" },
        { label: "Main platform and country", value: platformCountry || "Not given" },
        { label: "Buying installs", value: buyingInstalls },
        { label: "Anything else", value: notes || "None" },
      ],
    });
  } catch {
    return {
      status: "error",
      error: `Something went wrong sending your details. Please email ${d1Offer.contactEmail} directly.`,
    };
  }

  return { status: "success", name, game };
}
