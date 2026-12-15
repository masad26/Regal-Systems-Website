// Site-wide ways to reach us, now that the /contact page is gone (2026-12-15):
// "Book a call" opens the Calendly link from config/d1-audit.ts, or falls back
// to email if that link is emptied. /contact redirects to the free review form.

import { auditOffer } from "@/config/d1-audit";

export const contactEmail = auditOffer.contactEmail;
export const bookCallHref = auditOffer.bookingUrl || `mailto:${auditOffer.contactEmail}`;
