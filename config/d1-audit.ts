// Offer settings for the /d1-audit landing page.
// Edit the values in `auditOffer` to update the page; no page code needs to change.
//
// Capacity is an honest, hand-updated monthly cap. Set `capacityMonth` to the
// month you're booking ("YYYY-MM") and bump `auditsBooked` each time a studio
// signs. When the calendar moves past `capacityMonth`, the page stops showing a
// "left this month" count (it just says how many audits you take a month) until
// you set the new month. The page revalidates hourly, so that switch happens
// without a deploy. Nothing on the page counts down on its own.

export const auditOffer = {
  price: 500, // USD
  auditsPerMonth: 5,
  auditsBooked: 0, // update by hand when a studio signs
  capacityMonth: "2026-12", // the month `auditsBooked` refers to
  contactEmail: "contact@regalsystemstech.com",
  bookingUrl: "", // leave empty to hide the "Book a 20-minute call" button
  // Linked under the track-record strip. Leave empty to hide the link.
  upworkUrl: "https://www.upwork.com/agencies/1054621715504943104/",
  // Sample report offered as a download in the hero. Leave empty to hide the button.
  sampleReportUrl: "/downloads/Food-Hunt-D1-Retention-Audit-Sample.pdf",
};

export function usd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

function currentMonthKey(now: Date) {
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** True while `capacityMonth` is the current month, so the count is meaningful. */
export function capacityIsCurrent(now: Date = new Date()) {
  return currentMonthKey(now) === auditOffer.capacityMonth;
}

export function auditsLeft() {
  return Math.max(0, auditOffer.auditsPerMonth - auditOffer.auditsBooked);
}

/** True only when this month's cap is reached (never true for a stale month). */
export function capacityFull(now: Date = new Date()) {
  return capacityIsCurrent(now) && auditsLeft() === 0;
}

/** "December", from `capacityMonth`. */
export function capacityMonthName() {
  return new Date(`${auditOffer.capacityMonth}-01T00:00:00Z`).toLocaleDateString(
    "en-GB",
    { month: "long", timeZone: "UTC" },
  );
}

/** One honest line about availability, used in the hero and the price card. */
export function capacityLine(now: Date = new Date()) {
  if (capacityFull(now)) {
    return `${capacityMonthName()}'s audits are booked. Request now to reserve a spot next month.`;
  }
  if (capacityIsCurrent(now)) {
    return `${auditsLeft()} of ${auditOffer.auditsPerMonth} audits left in ${capacityMonthName()}`;
  }
  return `We take ${auditOffer.auditsPerMonth} audits a month`;
}
