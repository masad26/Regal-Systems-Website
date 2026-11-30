// Offer settings for the /d1-fix landing page.
// Edit the values in `d1Offer` to update the page; no page code needs to change.
//
// Note: the page is statically built, so date and spot changes take effect on
// the next deploy (push to main). Nothing on the page counts down or changes
// on its own.

export const d1Offer = {
  launchPrice: 1500, // USD, all-in
  regularPrice: 6000, // USD, after the first 5 studios
  totalValue: 10000, // "over $10,000" (with bonuses)
  spotsTotal: 5,
  spotsTaken: 0, // update by hand when a studio signs
  bonusDeadline: "2026-12-15", // bonuses shown only before this date (UTC)
  contactEmail: "contact@regalsystemstech.com",
  bookingUrl: "", // leave empty to hide the "Book a 20-minute call" button
  pdfUrl: "/downloads/Regal-Systems-6-Week-D1-Fix.pdf",
  // Founder video above the fit form. Leave empty to hide it. The video says
  // the launch price and the 15 December bonus deadline out loud, so the page
  // also hides it after the deadline or once launch spots are filled.
  founderVideoUrl: "/videos/d1-fix/founder-video.mp4",
  founderVideoPoster: "/videos/d1-fix/founder-video-poster.jpg",
  // Sample audit (teardown) video on YouTube, shown after "How you get there".
  // It doesn't mention the price or deadline, so it stays up permanently.
  // Leave the ID empty to hide it.
  teardownYoutubeId: "T0S0Ezs77V0",
  teardownPoster: "/videos/d1-fix/teardown-poster.jpg",
};

// Worth of each package component. Total without bonuses = sum of these.
export const d1ComponentValues = {
  audit: 1500,
  sprint: 4500,
  test: 1000,
};

export function usd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

export function spotsLeft() {
  return Math.max(0, d1Offer.spotsTotal - d1Offer.spotsTaken);
}

export function spotsFilled() {
  return spotsLeft() === 0;
}

export function bonusesActive(now: Date = new Date()) {
  return now.getTime() < Date.parse(`${d1Offer.bonusDeadline}T00:00:00Z`);
}

/** "over $10,000" while bonuses are on, "over $7,000" after the deadline. */
export function totalValueLabel() {
  const base =
    d1ComponentValues.audit + d1ComponentValues.sprint + d1ComponentValues.test;
  return `over ${usd(bonusesActive() ? d1Offer.totalValue : base)}`;
}

/** Plain-date deadline, e.g. "15 December 2026". */
export function bonusDeadlineLong() {
  return new Date(`${d1Offer.bonusDeadline}T00:00:00Z`).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );
}

/** Short deadline, e.g. "15 December". */
export function bonusDeadlineShort() {
  return new Date(`${d1Offer.bonusDeadline}T00:00:00Z`).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "long", timeZone: "UTC" },
  );
}

export const SPOTS_FILLED_MESSAGE = `Launch spots are filled. Current price: ${usd(
  d1Offer.regularPrice,
)}. Join the waitlist.`;
