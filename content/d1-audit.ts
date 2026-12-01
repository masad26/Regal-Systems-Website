// Static copy for the /d1-audit landing page. Price and capacity live in
// config/d1-audit.ts, not here.
//
// Deliberately audit-only: no fix sprint, no upsell, no "next step" pricing.
// The fix is pitched personally after a studio is happy with its audit.

export const proofStats = [
  { value: "2018", label: "Building Unity games since" },
  { value: "3,000+", label: "Hours delivered on Upwork" },
  { value: "Top Rated", label: "Upwork agency status" },
  { value: "9+ years", label: "Unity experience of the developer leading your audit" },
];

export const protects = [
  {
    lead: "Stops wasted ad spend.",
    text: "You find the leak that's costing you paid players every month, instead of buying more installs to cover it.",
  },
  {
    lead: "Stops wasted engineering.",
    text: "Your team fixes the cause the evidence points to, not a guess. One month of developer time spent on the wrong fix costs far more than the audit.",
  },
  {
    lead: "Stops you scaling a leaky game.",
    text: "You know whether it's safe to raise ad spend before you raise it.",
  },
  {
    lead: "Stops you killing a good game too early.",
    text: "Many games with a weak day one have fixable problems, not a bad mechanic.",
  },
];

export type CheckSource = "Public" | "Test build" | "Your data";

export const checks: { title: string; detail: string; source: CheckSource }[] = [
  {
    title: "Ads vs. first minutes",
    detail: "Your ads compared with your first minutes of gameplay. A mismatch loses players before level 1 ends.",
    source: "Public",
  },
  {
    title: "First session, timed",
    detail: "A timed recording of your first session, compared with your top 5 competitors.",
    source: "Public",
  },
  {
    title: "Ad timeline",
    detail: "When and how often ads appear in your game, compared with your top 5 competitors.",
    source: "Public",
  },
  {
    title: "Difficulty curve",
    detail: "Your difficulty curve, drawn from your level data, to find the walls where players quit.",
    source: "Your data",
  },
  {
    title: "Performance on real phones",
    detail: "Load time, frame rate and memory on real devices, from low-end Android to recent iPhones, plus a crash review.",
    source: "Test build",
  },
  {
    title: "Reasons to return",
    detail: "Why players don't come back the next day, read from your analytics.",
    source: "Your data",
  },
  {
    title: "Game feel",
    detail: "A side-by-side game feel video against the best game in your subgenre.",
    source: "Public",
  },
  {
    title: "Core mechanic market check",
    detail: "How your core mechanic stands against what's currently working in your subgenre.",
    source: "Public",
  },
];

export const deliverables = [
  "All 8 checks, each backed by a video, chart or benchmark",
  "Benchmarks against the top 5 games in your subgenre",
  "A ranked fix list: what to fix first, and the expected impact of each fix",
  "A findings call to walk your team through the results",
  "The report is yours to keep, whoever builds the fixes",
];

export const access = [
  {
    lead: "NDA first.",
    text: "We sign your NDA (or ours) before you share anything.",
  },
  {
    lead: "No code access.",
    text: "The audit never touches your Git repository or your live game.",
  },
  {
    lead: "Read-only analytics.",
    text: "View access to your analytics dashboard, nothing that can change data or settings.",
  },
  {
    lead: "A test build.",
    text: "A TestFlight or Android build for device testing.",
  },
  {
    lead: "About 2 hours of your time.",
    text: "About 1 hour to share access, a 45-minute kickoff and the findings call.",
  },
];

export const auditWeek = [
  {
    when: "Day 1",
    what: "Kickoff call (45 minutes). You share a test build and read-only analytics.",
  },
  {
    when: "Days 2 to 5",
    what: "Device tests, data review and competitor benchmarks.",
  },
  {
    when: "Day 7",
    what: "Report delivered, followed by the findings call with your team.",
  },
];

export const BUYING_INSTALLS_OPTIONS = ["Yes", "No", "Planning to"];
