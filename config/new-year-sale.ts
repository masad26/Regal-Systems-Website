// New Year Flash Sale (/new-year-sale), offer confirmed by the owner 2026-12-23:
// the first 5 signups before December 31 get everything in saleItems free, just
// for signing up. No paid project needed.

// ┌──────────────────────────────────────────────────────────────────────┐
// │ UPDATE THIS NUMBER BY HAND after each successful signup (0 to 5).    │
// │ Push to main and the counter on the page changes when Vercel is done.│
// │ At 5 the form closes by itself and the page says the spots are gone. │
// └──────────────────────────────────────────────────────────────────────┘
export const SIGNUPS_DONE = 0;

export const SPOTS_TOTAL = 5;

// "Before December 31": open until December 30 has ended everywhere on earth
// (UTC-12), so nobody is turned away while it's still the 30th for them.
const ENDS_AT = Date.parse("2026-12-31T12:00:00Z");

export const SALE_PATH = "/new-year-sale";

export type SaleStatus = "open" | "full" | "ended";

export function getSale(now = Date.now()) {
  const taken = Math.min(Math.max(Math.trunc(SIGNUPS_DONE), 0), SPOTS_TOTAL);
  const status: SaleStatus =
    taken >= SPOTS_TOTAL ? "full" : now >= ENDS_AT ? "ended" : "open";
  return { taken, left: SPOTS_TOTAL - taken, total: SPOTS_TOTAL, status };
}
