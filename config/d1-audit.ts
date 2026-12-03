// Offer settings for the /d1-audit landing page.
// Edit the values in `auditOffer` to update the page; no page code needs to change.
//
// Founding price: once the first 5 studios have signed, set `price` to 1000
// (the same as `regularPrice`). The founding-price lines then disappear.

export const auditOffer = {
  price: 500, // USD, what a studio pays today
  regularPrice: 1000, // USD, after the founding studios
  foundingStudios: 5,
  creditDays: 30, // days after the report is delivered to start the fix and get the price credited
  contactEmail: "contact@regalsystemstech.com",
  bookingUrl: "https://calendly.com/regalsystem/30min", // leave empty to hide the booking link
  // Linked under the track-record strip. Leave empty to hide the link.
  upworkUrl: "https://www.upwork.com/agencies/1054621715504943104/",
  // Sample report offered as a download. Leave empty to hide the links.
  sampleReportUrl: "/downloads/Food-Hunt-D1-Retention-Audit-Sample.pdf",
};

export function usd(amount: number) {
  return `$${amount.toLocaleString("en-US")}`;
}

/** "$500 for the first 5 studios, then $1,000", or null once the founding price has ended. */
export function foundingPriceLine() {
  const { price, regularPrice, foundingStudios } = auditOffer;
  if (price >= regularPrice) return null;
  return `${usd(price)} for the first ${foundingStudios} studios, then ${usd(regularPrice)}`;
}
