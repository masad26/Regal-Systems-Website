// Copy for the /d1-audit landing page. Price, founding offer and links live in
// config/d1-audit.ts, not here.
//
// The fix gets one short "After the report" section and nothing more: it is
// sold on the findings call, not on this page.
import { auditOffer, usd } from "@/config/d1-audit";

export const proofStats = [
  { value: "2018", label: "Building Unity games since" },
  { value: "3,000+", label: "Hours delivered on Upwork" },
  { value: "Top Rated", label: "Upwork agency status" },
  { value: "9+ years", label: "Unity experience of the developer leading the work" },
];

export const auditFitFor = [
  "You have a live hybrid-casual or puzzle game",
  "You're buying installs, or plan to start",
  "Your D1 (new players who come back the next day) is below 35% in your main markets",
];

export const protects = [
  {
    lead: "Stops wasted ad spend.",
    text: "You find the leak that's costing you paid players every month, instead of buying more installs to cover it.",
  },
  {
    lead: "Stops wasted engineering.",
    text: "Your team fixes the cause the evidence points to, not a guess. One month of developer time spent on the wrong fix costs far more than this.",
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
  "Why players quit on day one, with evidence for each reason",
  "What to fix first, with the expected impact of each fix",
  "How your game compares with the top 5 in your subgenre",
  "A call to walk your team through the findings",
  "A report you own, whoever builds the fixes",
];

export const access = [
  {
    lead: "NDA first.",
    text: "We sign it before you share any private data.",
  },
  {
    lead: "No code access.",
    text: "We never ask for your source code.",
  },
  {
    lead: "Read-only analytics.",
    text: "We can view your data, but we can't change it.",
  },
  {
    lead: "A test build.",
    text: "TestFlight or Android, for tests on real phones.",
  },
  {
    lead: "About 2 hours of your time.",
    text: "One kickoff call and one findings call. Your team keeps shipping.",
  },
];

export const auditWeek = [
  { when: "Day 1", what: "Kickoff call, 45 minutes." },
  { when: "Days 2 to 5", what: "Device tests, data review and competitor benchmarks." },
  { when: "Day 7", what: "Report delivered, then the findings call." },
];

export const auditFaqs = [
  {
    question: "Do you need our source code?",
    answer:
      "No. You can start with just your store link; the full check uses read-only analytics and a test build.",
  },
  {
    question: "Will you sign an NDA?",
    answer: "Yes, we send it before kickoff.",
  },
  {
    question: "Which engines do you cover?",
    answer: "We can check a game built in any engine. If you want us to build the fixes, we do that in Unity.",
  },
  {
    question: "Can we buy only the report?",
    answer: "Yes. It's yours to act on with your own team.",
  },
  {
    question: "How does the refund work?",
    answer: `If you're not happy with the findings or our work, you get the full ${usd(auditOffer.price)} back, no questions asked.`,
  },
  {
    question: "Our D1 is already above 35%. Is this for us?",
    answer:
      "Probably not; send us your D1 by platform and country and we'll tell you honestly.",
  },
];

export const BUYING_INSTALLS_OPTIONS = ["Yes", "No", "Planning to"];
