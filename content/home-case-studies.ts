// Homepage case studies, taken from real Upwork contracts (source: the
// "Case studies from real contracts" Claude Doc, 2026-12-15:
// https://claude.ai/artifact/DJhS1cqDjU9u7Pcv3AR8Zy).
//
// Rules from that doc, which this file must keep following:
// - No client names and no contract amounts until the client agrees. Only
//   Northward Games has agreed, and only to the demo video, so even that
//   project is described rather than named here.
// - No casino or real-money gambling work.
// - Every "after" is on record (contract, client message or public store page).
//   Quotes are the client's own words.

export type HomeCaseStudy = {
  key: string;
  /** Detail page in content/case-studies.ts. */
  slug: string;
  tag: string;
  lane: "game" | "startup";
  client: string;
  metric: string;
  metricLabel: string;
  before: string;
  after: string;
  quote?: { text: string; by: string };
};

export const featuredCaseStudy = {
  key: "strategy-demo",
  slug: "1v1-multiplayer-strategy-demo-from-design-spec",
  tag: "Build from a spec",
  client: "US indie game studio",
  title: "A 1v1 strategy game demo the studio now shows to people",
  video: {
    id: "y7B_JeGcbhI",
    title: "How we built a turn-based strategy game from scratch",
    poster: "/case-studies/escape-teutoburg/poster.jpg",
  },
  before: "A design spec and a combat damage sheet, but nothing playable to put in front of people.",
  after:
    "A Unity mobile demo with 1v1 online play and an offline mode, built from their documents. Bugs found in playtests were fixed the same day, and the full project was handed over.",
  quote: {
    text: "The game plays well so I have started to show it. Thanks for your hard work on this project!",
    by: "Founder, US indie game studio",
  },
  result: "Came back for a second contract",
};

export const homeCaseStudies: HomeCaseStudy[] = [
  {
    key: "learning-app-rescue",
    slug: "rescue-95-percent-done-unity-learning-app",
    tag: "Rescue",
    lane: "startup",
    client: "Education company",
    metric: "20 months",
    metricLabel: "of work, on a job planned for 1 to 2",
    before: "An Arabic learning app, 95% built in Unity, when its developers left.",
    after:
      "We took over code we didn't write and finished it, then stayed on. The app is on Google Play with 1M+ downloads.",
  },
  {
    key: "finish-and-launch",
    slug: "finish-and-launch-indie-game-both-stores",
    tag: "Finish and launch",
    lane: "game",
    client: "Indie game founder",
    metric: "10 fixes",
    metricLabel: "from a finishing list to live on both stores",
    before: "Testers got stuck at 1,700 points, there were no ads, and the game was in neither store.",
    after:
      "New splash, loading and game-over screens, score sharing, ads, an easier difficulty curve and a bug pass. Live on Google Play and the App Store.",
  },
  {
    key: "agency-embed",
    slug: "senior-unity-developer-us-agency-2-years",
    tag: "Co-development",
    lane: "game",
    client: "US product agency",
    metric: "2 years",
    metricLabel: "inside their team, on US Eastern hours",
    before: "An agency building apps, games and AR needed a senior Unity developer who could pass their test.",
    after:
      "Passed the Unity test and interview, then worked up to 50 hours a week on their projects and handed everything over cleanly.",
    quote: {
      text: "I would like to extend my deepest gratitude for the skill, dedication, and commitment you've displayed throughout your time on the project.",
      by: "Client, on the last day",
    },
  },
  {
    key: "backend-takeover",
    slug: "3d-world-realtime-backend-takeover",
    tag: "Takeover",
    lane: "startup",
    client: "Startup with a 3D world",
    metric: "Hired again",
    metricLabel: "straight after the handover",
    before: "A 3D world, almost done, when the backend changed and the original developer was gone.",
    after:
      "Moved the Unity client to the new WebSocket server and REST APIs (5 real-time events), working Dubai hours with their backend team.",
  },
];
