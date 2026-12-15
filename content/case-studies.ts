// Case studies from real Upwork contracts. Source: the "Case studies from real
// contracts" Claude Doc (https://claude.ai/artifact/DJhS1cqDjU9u7Pcv3AR8Zy),
// rebuilt 2026-12-15. Interim static content until Payload's CaseStudies
// collection ships (see .claude/rules/architecture.md).
//
// Rules from that doc, which every entry here must follow:
// - No client names, logos, photos or contract amounts until the client agrees.
//   Only Northward Games has agreed, and only to the demo video.
// - No casino or real-money gambling work.
// - Only results on record: the contract itself, a client message, or a public
//   store page. Quotes are the client's own words. The doc's "Fill in before
//   publishing" items are left out until confirmed, not guessed.
// - Left out for now: the MMO platform V1 and the iOS SDK (results not
//   confirmed), Dropper (launch not confirmed; its contract also had casino work).
//
// Old slugs from the previous version redirect in next.config.ts.

export type CaseStudy = {
  slug: string;
  lane: "game" | "startup";
  serviceLine: string;
  /** SEO title: "[Service] Case Study: [Outcome]". */
  title: string;
  /** Short title for cards. */
  cardTitle: string;
  /** Meta description; must carry the metric. */
  description: string;
  metric: string;
  metricLabel: string;
  timeframe: string;
  platform: string;
  /** The client, described, never named. */
  client: string;
  situation: string;
  /** The client's own words from their job post, if useful. */
  jobPostQuote?: string;
  whatWeDid: string[];
  results: string[];
  quote?: { text: string; by: string };
  video?: { id: string; title: string; poster: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "1v1-multiplayer-strategy-demo-from-design-spec",
    lane: "game",
    serviceLine: "Full-Cycle Game Development",
    title: "Game Development Case Study: A 1v1 Multiplayer Strategy Demo, Built From the Studio's Spec",
    cardTitle: "A 1v1 multiplayer strategy demo the studio now shows to people",
    description:
      "An indie studio had a design spec and a damage sheet. We built a Unity mobile demo with 1v1 online play; the studio now shows it and came back for a second contract.",
    metric: "1v1 online",
    metricLabel: "playable mobile demo, built from design documents",
    timeframe: "3 contracts, Sep 2025 to Sep 2026",
    platform: "Unity, iOS",
    client: "US indie game studio",
    situation:
      "The studio had a design spec and a combat damage sheet for a turn-based strategy game, and needed a playable mobile demo to put in front of people.",
    jobPostQuote:
      "Develop the demo, with 1v1 capabilities, using the specifications from these documents.",
    whatWeDid: [
      "Built the Unity mobile demo from the studio's design documents: unit combat with 1v1 online play and an offline mode.",
      "Implemented the combat rules from the damage sheet: light units fall in 2 attacks, heavy units in 3, with terrain and elevation modifiers.",
      "When damage dropped for hurt attackers, confirmed the intended rule with the studio and shipped a fixed build.",
      "When playtests showed the camera centring on enemy units mid-match, found the root cause and sent a tested fix for offline and multiplayer the same day.",
      "Delivered iOS builds under the studio's bundle ID, then handed over the full Unity project with clearly labelled folders.",
    ],
    results: [
      "The studio started showing the demo.",
      "They came back for a second round of changes.",
      "They approved the demo video below for our portfolio.",
    ],
    quote: {
      text: "The game plays well so I have started to show it. Thanks for your hard work on this project!",
      by: "Founder, US indie game studio",
    },
    video: {
      id: "y7B_JeGcbhI",
      title: "How we built a turn-based strategy game from scratch",
      poster: "/case-studies/escape-teutoburg/poster.jpg",
    },
  },
  {
    slug: "finish-and-launch-indie-game-both-stores",
    lane: "game",
    serviceLine: "Co-Development & Production Support",
    title: "Co-Development Case Study: A 10-Point Finishing List to Live on Both Stores",
    cardTitle: "From a finishing list to live on Google Play and the App Store",
    description:
      "An indie game was nearly done but not shippable: testers stuck at 1,700 points, no ads, in neither store. We worked through 10 fixes and launched it on both stores.",
    metric: "10 fixes",
    metricLabel: "from a finishing list to live on both stores",
    timeframe: "Nov to Dec 2024",
    platform: "Unity, iOS and Android",
    client: "Indie game founder",
    situation:
      "An indie arcade game was nearly finished but not ready to ship. Testers kept getting stuck at around 1,700 points, there were no ads, and it was in neither store.",
    whatWeDid: [
      "Worked through the founder's 10-point finishing list.",
      "Made new splash, loading and game-over screens, and added score sharing.",
      "Added ads so the game could earn.",
      "Eased the difficulty curve where testers got stuck.",
      "Improved the lighting and did a full bug pass.",
      "Uploaded the game to Google Play and the App Store.",
    ],
    results: ["The game is live on Google Play and the App Store."],
    quote: {
      text: "They leveraged their expertise to seamlessly guide me through the entire App Store and Google Play launch process, thoroughly eliminating bugs and ensuring the game was fully optimized for peak performance.",
      by: "Founder, indie game studio",
    },
  },
  {
    slug: "senior-unity-developer-us-agency-2-years",
    lane: "game",
    serviceLine: "Co-Development & Production Support",
    title: "Co-Development Case Study: 2 Years as a US Agency's Senior Unity Developer",
    cardTitle: "Two years inside a US agency's team as its senior Unity developer",
    description:
      "A US agency building mobile apps, games and AR needed a senior Unity developer. We passed their Unity test and worked in their team for 2 years, up to 50 hours a week.",
    metric: "2 years",
    metricLabel: "inside their team, on US Eastern hours",
    timeframe: "Jul 2021 to May 2023",
    platform: "Unity (C#), mobile and AR",
    client: "US product and development agency",
    situation:
      "An agency that builds mobile apps, mobile games and AR experiences for its own clients needed a senior Unity developer who could work at least 5 hours a day inside 9am to 5pm Eastern. Hiring meant passing a Unity test and an interview.",
    jobPostQuote:
      "a senior Unity Experience Developer for our project work ... mobile apps, mobile game apps, AR experiments.",
    whatWeDid: [
      "Passed the agency's Unity test and interview.",
      "Worked inside their team on mobile app, mobile game and AR projects for about two years, on US Eastern hours.",
      "Flexed hours with their pipeline: down to 30 a week while new app designs were approved, back up to 40 to 50 after.",
      "Handed everything over cleanly to the next developer at the end.",
    ],
    results: ["About two years of continuous work inside the agency's team."],
    quote: {
      text: "I would like to extend my deepest gratitude for the skill, dedication, and commitment you've displayed throughout your time on the project.",
      by: "Client, on the last day",
    },
  },
  {
    slug: "redeem-codes-starter-packs-500-game-publisher",
    lane: "game",
    serviceLine: "Co-Development & Production Support",
    title: "Live-Ops Case Study: Redeem Codes and Starter Packs for a 500-Game Publisher",
    cardTitle: "Redeem codes and starter packs for a publisher with up to 500 games",
    description:
      "A mobile game publisher with up to 500 Unity Android games needed redeem codes and starter packs in its live games. We built and ran the system over 16 months.",
    metric: "16 months",
    metricLabel: "of live-ops work on published games",
    timeframe: "Apr 2022 to Aug 2023",
    platform: "Unity, Android",
    client: "Mobile game publisher (Germany)",
    situation:
      "A publisher running a portfolio of up to 500 Unity Android games wanted game keys and starter packs in each game, so players could redeem codes from a rewards platform for bonus items.",
    jobPostQuote:
      "We run a portfolio of up to 500 mobile games (Unity/Android) and are looking for someone who can create and manage (a) games keys and (b) starter packs for each game.",
    whatWeDid: [
      "Built the redeem-code system: game keys and starter packs (bonus items) added to the publisher's Unity Android games.",
      "Ran it on their live games, so the publisher could hand out codes that unlock rewards in each game.",
    ],
    results: ["A 16-month engagement on live, published games."],
  },
  {
    slug: "rescue-95-percent-done-unity-learning-app",
    lane: "startup",
    serviceLine: "Dedicated Product Team",
    title: "App Rescue Case Study: A 95%-Done Learning App Finished, Then 20 Months of Work",
    cardTitle: "Took over a 95%-done learning app after its developers left",
    description:
      "An education company's Arabic learning app was 95% built in Unity when its developers left. We took it over and finished it; a 1 to 2 month job became 20 months.",
    metric: "20 months",
    metricLabel: "of work, on a job planned for 1 to 2",
    timeframe: "Oct 2021 to Jun 2023",
    platform: "Unity, mobile",
    client: "Education company",
    situation:
      "An education company had an Arabic learning app built in Unity that was 95% done when its developers left. They needed someone to take over code they hadn't written and finish it, in an estimated 1 to 2 months.",
    jobPostQuote:
      "We have developed an Arabic Educational App with Unity and 95% of the project is done. The developers that were working on the project are unable to continue.",
    whatWeDid: [
      "Took over a codebase written by other developers.",
      "Finished the remaining work. The brief covered PlayFab and JSON data, right-to-left Arabic text in Unity, Unity UI and animation, Google and Facebook Analytics, and push and local notifications.",
      "Stayed on for further work after the rescue.",
    ],
    results: [
      "A job planned for 1 to 2 months became a 20-month engagement.",
      "The app is on Google Play with 1M+ downloads.",
    ],
  },
  {
    slug: "3d-world-realtime-backend-takeover",
    lane: "startup",
    serviceLine: "Dedicated Product Team",
    title: "Takeover Case Study: A 3D World Moved to a New Real-Time Backend",
    cardTitle: "Moved a 3D world to a new real-time backend after its developer left",
    description:
      "A startup's 3D world was almost done when its backend changed and the original developer left. We moved 5 real-time events to the new server and were hired again straight after.",
    metric: "Hired again",
    metricLabel: "straight after the handover",
    timeframe: "Jan to May 2021, then a second contract",
    platform: "Unity, WebSocket and REST",
    client: "Startup with a backend team in Dubai",
    situation:
      "A startup had a 3D world where users log in and interact. It was almost complete, but the WebSocket server and APIs had to change, and the developer who built the first version was no longer available.",
    jobPostQuote:
      "It's almost complete. However, we had to change the web socket server and the APIs and the developer who did the initial proof of concept socket server is not available.",
    whatWeDid: [
      "Moved the Unity client to the new WebSocket server and REST APIs: 5 real-time events and endpoints.",
      "Worked live with the founder and the backend developers, in their Dubai time zone.",
    ],
    results: ["The client hired us again straight after, for further Unity development."],
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getCaseStudiesByLane(lane: CaseStudy["lane"]) {
  return caseStudies.filter((cs) => cs.lane === lane);
}

/** Previous slugs, redirected in next.config.ts so old links and search results still land. */
export const retiredCaseStudySlugs: Record<string, string> = {
  "co-dev-two-platform-launch-2-weeks": "/case-studies/finish-and-launch-indie-game-both-stores",
  "full-cycle-two-games-two-platforms-8-weeks": "/case-studies",
  "full-cycle-five-game-html5-suite-12-weeks": "/case-studies",
  "co-dev-ongoing-unity-partnership": "/case-studies",
};
