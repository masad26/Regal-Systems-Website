// Server side: turns the lead-context hidden fields (see lead-context.ts)
// into readable lines for the lead email.
export function leadContextLines(formData: FormData) {
  const get = (k: string) => String(formData.get(k) ?? "").trim().slice(0, 500);
  const landing = get("sourceLanding");
  let source = "Unknown";
  try {
    const url = new URL(landing);
    const utm = ["utm_source", "utm_medium", "utm_campaign"]
      .map((k) => url.searchParams.get(k))
      .filter(Boolean);
    if (utm.length) source = utm.join(" / ");
  } catch {
    // ignore
  }
  const referrer = get("sourceReferrer");
  if (source === "Unknown" && referrer) {
    try {
      source = new URL(referrer).hostname;
    } catch {
      // ignore
    }
  } else if (source === "Unknown" && landing) {
    source = "Direct (typed URL, bookmark, or app that hides the referrer)";
  }
  return [
    { label: "Source", value: source },
    { label: "First landing page", value: landing || "Unknown" },
    { label: "Referrer", value: referrer || "None" },
    { label: "First visit", value: get("sourceFirstSeen") || "Unknown" },
    { label: "Session replay", value: get("replayUrl") || "Not recorded" },
  ];
}
