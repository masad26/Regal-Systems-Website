// Static copy for the /d1-fix landing page (brief: d1-fix-landing-page-brief.md).
// Prices, spots and dates live in config/d1-offer.ts, not here.

export const fitFor = [
  "You have a live hybrid-casual or puzzle game",
  "You're buying installs, or plan to start",
  "Your day-1 retention (the share of new players who come back the day after installing) is below 35% in your main markets",
];

export const fitNotFor = [
  "Your day-1 retention is already 40% or higher. Your players leave later, after the first week or month, and that needs a different fix",
  "Your game isn't live yet",
  "You aren't spending on user acquisition and don't plan to",
];

export const outcomes = [
  "You know exactly why new players leave, backed by evidence, not opinions.",
  "The biggest leak is fixed in your live build.",
  "A test on real players shows how many more come back on day 1 and day 7, so you decide what to do next with numbers.",
];

export const steps = [
  {
    title: "Find the leak: D1 Retention Audit",
    when: "Week 1",
    body: "We check your game against the 8 most common reasons players quit hybrid-casual games on day one: ads that don't match the game, a slow first session, ads shown too early, difficulty walls, performance problems, no reason to return, weak game feel and a tired core mechanic. You get evidence for each: videos, charts and benchmarks against the top 5 games in your subgenre, plus a ranked fix list.",
  },
  {
    title: "Fix it: Fix Sprint",
    when: "Weeks 2 to 5",
    body: "We fix the top problem in your Unity build. Choose from Performance, First Session, Ad Rules & Monetization, Return Systems, Game Feel or Difficulty.",
  },
  {
    title: "Prove it: test it on real players",
    when: "Weeks 5 to 6",
    body: "We switch the fix on for half of your new players and leave it off for the other half. Comparing the two groups shows how many more players come back on day 1 and day 7, and how much more each player earns, before you give the fix to everyone.",
  },
];

export const timeline = [
  {
    week: "1",
    happens: "Audit: device tests, data review, competitor benchmarks",
    result: "Ranked fix list with evidence",
  },
  {
    week: "2",
    happens: "Sprint kickoff and plan",
    result: "Agreed targets and delivery date",
  },
  {
    week: "3 to 4",
    happens: "Fix built in your Unity project",
    result:
      "Working build with the fix ready to switch on or off without an app update",
  },
  {
    week: "5",
    happens: "Release to a test group of new players",
    result: "Test running: half of new players get the fix",
  },
  {
    week: "6",
    happens: "Read the results",
    result:
      "How many more players stay and how much more they earn, plus the next recommended fix",
  },
];

export const effortSplit = [
  {
    we: "Play, test and profile the game on real devices",
    you: "Share a test build and read-only analytics access (about 1 hour)",
  },
  {
    we: "Benchmark against your top competitors",
    you: "Join a 45-minute kickoff and a findings call",
  },
  {
    we: "Build the fix in your Unity project, through pull requests",
    you: "Review and merge the pull requests",
  },
  {
    we: "Set up the test so half of new players get the fix",
    you: "Approve the release to a test group",
  },
  {
    we: "Report results with a recommendation",
    you: "Decide the next step",
  },
];

export type ValueItem = { lead?: string; text: string };
export type ValueList = { heading: string; items: ValueItem[] };
export type ValueCard = {
  id: "audit" | "sprint" | "test";
  title: string;
  when: string;
  lists: ValueList[];
};

export const valueCards: ValueCard[] = [
  {
    id: "audit",
    title: "D1 Retention Audit",
    when: "Week 1",
    lists: [
      {
        heading: "How it protects your money:",
        items: [
          {
            lead: "Stops wasted ad spend.",
            text: "Example: 100,000 installs a month at $0.50 each is $50,000 of ad spend. If your day-1 retention is 5 points below the genre benchmark, about 5,000 of those paid players leave on day one, roughly $2,500 lost every month. The audit pays for itself in under a month.",
          },
          {
            lead: "Stops wasted engineering.",
            text: "Your team fixes the cause the evidence points to, not a guess. One month of developer time spent on the wrong fix costs more than the audit.",
          },
          {
            lead: "Stops you scaling a leaky game.",
            text: "You know whether it's safe to raise ad spend before you raise it.",
          },
          {
            lead: "Stops you killing a good game too early.",
            text: "Many games with weak day one have fixable problems, not a bad mechanic.",
          },
          {
            lead: "Gives you a ranked plan.",
            text: "What to fix first and its expected impact, so every next dollar goes to the biggest leak.",
          },
        ],
      },
      {
        heading:
          "What's inside: 8 checks, each with a video, chart or benchmark:",
        items: [
          { text: "Your ads compared with your first minutes of gameplay" },
          {
            text: "A timed recording of the first session, compared with your top 5 competitors",
          },
          { text: "Your ad timeline compared with your top 5 competitors" },
          { text: "Your difficulty curve, drawn from your level data" },
          { text: "Performance tests on real phones, plus a crash review" },
          { text: "Why players don't return the next day, from your analytics" },
          {
            text: "A side-by-side game feel video against the best game in your subgenre",
          },
          { text: "A market check of your core mechanic" },
        ],
      },
    ],
  },
  {
    id: "sprint",
    title: "Fix Sprint",
    when: "Weeks 2 to 5",
    lists: [
      {
        heading: "How it works, step by step:",
        items: [
          {
            lead: "Safe access first.",
            text: "We sign an NDA, then you give us access to your Git repository, a test build and read-only analytics. Nothing reaches your live game without your approval.",
          },
          {
            lead: "A plan you approve.",
            text: "In week 2 you get a written plan for your top problem, with measurable targets and a delivery date.",
          },
          {
            lead: "Built by senior Unity developers.",
            text: "The work is led by a Unity developer with 9+ years of experience and done in a separate branch of your project.",
          },
          {
            lead: "You always know where it stands.",
            text: "A short daily update in your Slack or Discord, and one 30-minute call a week.",
          },
          {
            lead: "Your team stays in control.",
            text: "Every change comes as a pull request your developers review, with clean, documented code.",
          },
          {
            lead: "Tested before handover.",
            text: "On real phones, from low-end Android devices to recent iPhones.",
          },
          {
            lead: "Ready to switch on or off.",
            text: "The fix ships behind a switch, so you can turn it on or off without an app update.",
          },
        ],
      },
      {
        heading: "Why it's worth $4,500:",
        items: [
          {
            text: "About 4 weeks of senior Unity work, plus planning, testing and project management.",
          },
          {
            text: "No hiring: recruiting a senior Unity developer takes months and costs more every month.",
          },
          {
            text: "Your roadmap keeps moving: your team spends about 4 to 6 hours in total.",
          },
          { text: "You get proven, reusable code, not a first attempt." },
        ],
      },
    ],
  },
  {
    id: "test",
    title: "Real-player test",
    when: "Weeks 5 to 6",
    lists: [
      {
        heading: "What we do:",
        items: [
          {
            text: "Switch the fix on for half of your new players and leave it off for the other half.",
          },
          {
            text: "Agree what success means up front: how many players return on day 1 and day 7, how much each player earns, how long they play.",
          },
          { text: "Check your tracking works before the test starts." },
          {
            text: "Run the test until enough players have gone through for a reliable answer, with no early calls on noisy data.",
          },
          {
            text: "Explain the results in plain language, in a short report and a call.",
          },
          {
            text: "Give you a clear next step: roll the fix out to everyone, adjust it, or switch it off.",
          },
        ],
      },
      {
        heading: "Why it's worth $1,000:",
        items: [
          {
            lead: "Protects your revenue.",
            text: "A change that hurts earnings is caught before all your players see it.",
          },
          {
            lead: "Ends the guesswork.",
            text: "Decisions come from your own player data, not opinions.",
          },
          {
            lead: "Gives you proof.",
            text: "Results you can show your team, investors or a publisher.",
          },
          {
            lead: "Shows what to fix next.",
            text: "Each result points to the next biggest leak.",
          },
        ],
      },
    ],
  },
];

export const bonuses = [
  {
    bonus: "A polished sample level, shown before and after",
    does: "See the game-feel upgrade with your own eyes",
    worth: 750,
  },
  {
    bonus:
      "A reusable Unity module you keep (daily rewards, ad rules or game-feel toolkit)",
    does: "Source code your team can reuse in every future game",
    worth: 750,
  },
  {
    bonus:
      "Competitor benchmark pack: first session, ad timeline and game-feel clips of your top 5 rivals",
    does: "A reference library for your whole team",
    worth: 500,
  },
  {
    bonus: "30 days of support after the sprint",
    does: "Any bug from our work is fixed at no cost",
    worth: 500,
  },
  {
    bonus: "A ready-made tracking plan for your analytics",
    does: "Every future change becomes measurable",
    worth: 400,
  },
  {
    bonus: "Ad-timing settings template",
    does: "Tune ad timing yourself, without new builds",
    worth: 300,
  },
];

export const BUYING_INSTALLS_OPTIONS = ["Yes", "No", "Planning to"];
