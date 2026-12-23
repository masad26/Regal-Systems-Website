// Seasonal winter look (snow, string lights, snowy hills on the navy sections).
// It is decoration only, and it switches itself off at `ends` without a deploy.
// To turn it off sooner set `enabled` to false. For next year, change the dates.
export const WINTER = {
  enabled: true,
  starts: "2026-12-01T00:00:00Z",
  ends: "2027-02-01T00:00:00Z",
};

export function isWinter(now = Date.now()) {
  return (
    WINTER.enabled &&
    now >= Date.parse(WINTER.starts) &&
    now < Date.parse(WINTER.ends)
  );
}
