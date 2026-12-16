// Site-wide ways to reach us. "Book a call" opens the Calendly link, or falls
// back to email if that link is emptied. /contact redirects to the free review
// form. These lived in config/d1-audit.ts until /d1-audit was removed (2026-12-16).

export const contactEmail = "contact@regalsystemstech.com";
// Leave empty to make every "Book a call" button open an email instead.
export const bookingUrl = "https://calendly.com/regalsystem/30min";
// Linked from the track-record strip. Leave empty to hide the link.
export const upworkUrl = "https://www.upwork.com/agencies/1054621715504943104/";

export const bookCallHref = bookingUrl || `mailto:${contactEmail}`;
