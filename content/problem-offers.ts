// One offer page per problem on the homepage ("My game is stuck" etc.),
// written in the shape of Alex Hormozi's "$100M Offers": name the pain, show
// the dream outcome, raise the odds (proof), cut the wait and the effort,
// list every obstacle with its fix, stack what's included, add the bonuses,
// then reverse the risk with a free first step and a guarantee.
//
// Rendered by components/marketing/problem-offer.tsx at
// /game-development-outsourcing/[problem] and /startup-app-development/[problem].
//
// Business decisions behind these pages (confirmed by the owner 2026-12-15):
// - Every offer opens with something valuable and free, shaped to the pain,
//   back within 24 hours; the paid work comes after (fixed price where the
//   scope is known, then $30/hour for ongoing work).
// - Guarantee: a milestone that isn't what was agreed is fixed at no extra
//   cost before it's paid for; the free plan is the client's to keep either way.
// - Bonuses on every offer: 14 days of free fixes after delivery (bugs in our
//   own work), and Firebase analytics plus crash reporting set up (not on art).
// - No capacity limit or other scarcity is shown. (The one exception is the New
//   Year sale, 5 spots until December 31, 2026: config/new-year-sale.ts.)
// Don't add guarantees, bonuses, deadlines or limits without asking the owner.
// No em dashes: this is visitor copy.

import { HOURLY_RATE, getServiceLine } from "@/content/services";
import { pricingEntries, type PricingTier } from "@/content/pricing";

export type Lane = "game" | "startup";

export type OfferStep = {
  title: string;
  body: string;
  /** What the visitor has to do in this step, in a few words. */
  youDo: string;
  /** What this step costs. "Free" renders as a gold chip. */
  cost: string;
};

export type ProblemOffer = {
  /** Matches the homepage card key and the ProblemIcon name. */
  key: string;
  lane: Lane;
  slug: string;
  /** content/services.ts value, used to pre-fill the review form. */
  service: string;
  serviceName: string;
  /** The pain, in the visitor's own words (shown in quotes). */
  pain: string;
  /** Short name for breadcrumbs and links. */
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  subhead: string;
  /** The free first step: the "valuable thing upfront" for this pain. */
  entry: {
    name: string;
    send: string;
    get: string[];
  };
  symptoms: string[];
  costOfWaiting: string;
  /** Hormozi's value equation, one answer each. */
  value: {
    dream: string;
    proof: string;
    speed: string;
    effort: string;
  };
  steps: OfferStep[];
  obstacles: { worry: string; fix: string }[];
  included: string[];
  bonuses: { title: string; body: string }[];
  price: { label: string; value: string }[];
  /** Case study slugs from content/case-studies.ts, same lane only. */
  proof: string[];
};

// ── Shared pieces ─────────────────────────────────────────────────────────

const hourly = `$${HOURLY_RATE}/hour`;
const priceOf = (value: string) => getServiceLine(value)?.priceNote ?? "";

function tiersOf(slug: string): PricingTier[] {
  const entry = pricingEntries.find((e) => e.slug === slug);
  return entry && entry.kind === "tiered" ? entry.tiers : [];
}
const tierLine = (t: PricingTier) => `${t.name} ${t.price}`;
const gameTiers = tiersOf("full-cycle");
const mvpTiers = tiersOf("mvp-development");

const fixesBonus = (extra = "") => ({
  title: "14 days of free fixes",
  body: `If something we built breaks after delivery, we fix it free for 14 days.${extra}`,
});

const analyticsBonus = {
  title: "Analytics and crash reporting, set up",
  body: "Firebase Analytics and Crashlytics wired in, so you can see where people leave and what crashes, without asking us.",
};

const updatesLine = "Daily written updates in Slack or Discord, plus a weekly 30-minute call";

export const offerGuarantee = {
  title: "The milestone guarantee",
  body: "Every milestone is agreed in writing before work starts. If one isn't what we agreed, we fix it at no extra cost before you pay for it.",
  keep: "And the free plan is yours to keep, even if you hire someone else.",
};

// ── The offers ────────────────────────────────────────────────────────────

export const problemOffers: ProblemOffer[] = [
  {
    key: "stuck",
    lane: "game",
    slug: "finish-unfinished-unity-game",
    service: "co-development",
    serviceName: "Co-Development & Production Support",
    pain: "My game is stuck or half-finished.",
    shortName: "Finish a stuck game",
    metaTitle: "Hire a Unity Developer to Finish Your Game",
    metaDescription:
      "Unity game stuck or half-finished? Hire a Unity developer who takes it over. Free Rescue Plan in 24 hours: what's broken, what to keep, and a fixed price.",
    headline: "Hire a Unity developer to finish and launch your game, without starting over",
    subhead:
      "Send us the project. Within 24 hours you get a written Rescue Plan: what's broken, what's worth keeping, and a fixed price to finish it. Free, and yours to keep.",
    entry: {
      name: "Free Rescue Plan",
      send: "A repo, a build or a store link, and a few lines on where it's stuck.",
      get: [
        "Every bug and unfinished feature we find, in plain English",
        "What's worth keeping and what needs rebuilding",
        "The order we'd fix things to reach launch fastest",
        "A fixed price and a timeline to finish",
      ],
    },
    symptoms: [
      "The last developer left and nobody understands the code.",
      "Every fix breaks something else.",
      "It's been “nearly done” for months.",
      "You can't tell if it's worth finishing or starting again.",
    ],
    costOfWaiting:
      "Every month a game sits at 90%, it costs you and earns nothing. No player has seen it, and the idea gets older.",
    value: {
      dream: "Your game finished and live on Google Play and the App Store, with the code still yours.",
      proof: "Unfinished Unity projects are our main work. One indie game went from a 10-point finishing list to live on both stores.",
      speed: "Your plan arrives within 24 hours. That indie game went from open bugs to both stores in 2 weeks.",
      effort: "You send a link and answer a few questions. We read the code, fix it and handle the store uploads.",
    },
    steps: [
      {
        title: "Send us the project",
        body: "A repo, a build or a store link, plus a few lines on where it's stuck. Ask for an NDA and we sign it before you share anything.",
        youDo: "About 10 minutes",
        cost: "Free",
      },
      {
        title: "Get your Rescue Plan",
        body: "Within 24 hours, in writing: what's broken, what's left, what to keep, and a fixed price to finish. Say no and keep the plan.",
        youDo: "Read it, decide",
        cost: "Free",
      },
      {
        title: "We finish it in milestones",
        body: "Each milestone is agreed in writing. You get a daily update and a build to test at each one. If it isn't what we agreed, we fix it before you pay.",
        youDo: "Test each build",
        cost: "The fixed price from your plan, paid per milestone",
      },
      {
        title: "Launch, then keep going if you want",
        body: "We submit to Google Play and the App Store under your accounts and hand over the code. Updates and new features after that are hourly, only when you ask.",
        youDo: "Press publish",
        cost: `${hourly}, only if you want more`,
      },
    ],
    obstacles: [
      { worry: "I don't know what's wrong with the code.", fix: "The Rescue Plan tells you in writing, before you spend anything." },
      { worry: "I've been burned by a developer before.", fix: "You test each milestone before you pay for it, and the code is yours as soon as it's paid." },
      { worry: "I can't afford to start over.", fix: "We keep everything that works. The plan says plainly what's worth saving." },
      { worry: "I don't know how long it'll take.", fix: "The plan states a timeline next to the fixed price." },
    ],
    included: [
      "A senior Unity developer on your project",
      "Bug fixes and the unfinished features from your plan",
      "Google Play and App Store submission, under your accounts",
      updatesLine,
      "Full source code and assets handed over",
    ],
    bonuses: [fixesBonus(), analyticsBonus],
    price: [
      { label: "Rescue Plan", value: "Free" },
      { label: "Finishing the game", value: "Fixed price, from your plan" },
      { label: "Ongoing work", value: priceOf("co-development") },
    ],
    proof: ["finish-and-launch-indie-game-both-stores", "1v1-multiplayer-strategy-demo-from-design-spec"],
  },

  {
    key: "not-earning",
    lane: "game",
    slug: "game-monetization-ads-in-app-purchases",
    service: "co-development",
    serviceName: "Co-Development & Production Support",
    pain: "It's finished, but it isn't earning.",
    shortName: "Make a game earn",
    metaTitle: "Mobile Game Monetization: Ads and In-App Purchases",
    metaDescription:
      "Mobile game monetization for a live game that isn't earning. Free Revenue Leak Report in 24 hours: where players quit and where ads and purchases are missing.",
    headline: "Mobile game monetization that turns your finished game into one that pays you back",
    subhead:
      "Send us the store link or a build. Within 24 hours you get a written report on where your game loses money, and a fixed price to fix it. Free.",
    entry: {
      name: "Free Revenue Leak Report",
      send: "A Google Play or App Store link, or a build.",
      get: [
        "Where new players are most likely to quit in the first minutes, from playing it ourselves",
        "Where ads and in-app purchases are missing or badly placed",
        "The changes, ranked by how much we expect each to help",
        "A fixed price for making them",
      ],
    },
    symptoms: [
      "Downloads come in, but revenue doesn't.",
      "There are no ads or in-app purchases yet, or they went in as an afterthought.",
      "New players leave in the first few minutes.",
      "You don't know which change would make the biggest difference.",
    ],
    costOfWaiting:
      "You've already paid for the whole game. Every player who leaves today without spending is revenue you won't get back later.",
    value: {
      dream: "A game that earns from ads and in-app purchases, without driving players away.",
      proof: "We've added ads to indie games before launch, and built redeem codes and starter packs for a publisher with up to 500 live games.",
      speed: "Your report arrives within 24 hours. The fixes ship as a normal store update.",
      effort: "You send a store link. We play it, find the leaks, build the fixes and hand you the update to publish.",
    },
    steps: [
      {
        title: "Send us the game",
        body: "A store link or a build. Analytics access helps if you have it, but you don't need it.",
        youDo: "About 5 minutes",
        cost: "Free",
      },
      {
        title: "Get your Revenue Leak Report",
        body: "Within 24 hours, in writing: where players leave, where money is left on the table, and a fixed price to fix it. Say no and keep the report.",
        youDo: "Read it, decide",
        cost: "Free",
      },
      {
        title: "We fix the leaks",
        body: "Rewarded and interstitial ads, in-app purchases, starter packs, and the early moments where players quit. Agreed milestones, a daily update and a build to test at each one.",
        youDo: "Test each build",
        cost: "The fixed price from your report, paid per milestone",
      },
      {
        title: "Ship the update, then keep improving",
        body: "We prepare the store update. Analytics and crash reporting come set up, so you can watch the numbers move. Further tuning is hourly, only when you ask.",
        youDo: "Publish the update",
        cost: `${hourly}, only if you want more`,
      },
    ],
    obstacles: [
      { worry: "Ads will drive my players away.", fix: "We put them where they cost the least: rewarded ads players choose to watch, and breaks at natural pauses." },
      { worry: "I can't tell what's actually wrong.", fix: "The report names the exact spots, from playing your game, before you pay anything." },
      { worry: "I don't want to rebuild the game.", fix: "Everything goes into the game you have, as a normal update." },
      { worry: "I won't know if it worked.", fix: "Analytics and crash reporting come set up, so you see the results yourself." },
    ],
    included: [
      "Rewarded and interstitial ads, placed where your report says",
      "In-app purchases and starter packs",
      "Fixes for the early moments where players quit",
      "The store update, ready for Google Play and the App Store",
      updatesLine,
    ],
    bonuses: [fixesBonus(), analyticsBonus],
    price: [
      { label: "Revenue Leak Report", value: "Free" },
      { label: "Fixing the leaks", value: "Fixed price, from your report" },
      { label: "Ongoing tuning", value: priceOf("co-development") },
    ],
    proof: ["finish-and-launch-indie-game-both-stores", "redeem-codes-starter-packs-500-game-publisher"],
  },

  {
    key: "not-in-stores",
    lane: "game",
    slug: "publish-game-google-play-app-store",
    service: "porting",
    serviceName: "Porting & QA",
    pain: "It's ready, but it isn't in the stores yet.",
    shortName: "Get a game into the stores",
    metaTitle: "Game Porting and Publishing on Google Play and App Store",
    metaDescription:
      "Game porting services for finished games. Get a free Store-Readiness Check in 24 hours, then porting and Google Play and App Store submission for a flat $1,000.",
    headline: "Game porting and publishing: get your finished game live on Google Play and the App Store",
    subhead:
      "Send us the build. Within 24 hours you get a written list of everything that would get it rejected, and the price to launch it. Free.",
    entry: {
      name: "Free Store-Readiness Check",
      send: "A build or the Unity project, and which stores you want.",
      get: [
        "What would get the build rejected by Google Play or App Store review",
        "Crashes and performance problems we find in testing",
        "The store setup still missing: privacy policy, data safety form, permissions, content rating",
        "Whether the $1,000 flat port applies, or which fixes come first",
      ],
    },
    symptoms: [
      "Store review rejected it and the reason makes no sense.",
      "It runs on your phone but crashes on other people's.",
      "Privacy forms, target SDKs and certificates are eating your weeks.",
      "It's on one store and you want it on the other.",
    ],
    costOfWaiting:
      "A finished game outside the stores earns nothing and teaches you nothing. Every week of store paperwork is a week without real players.",
    value: {
      dream: "Your game live on both stores, under your own developer accounts.",
      proof: "We run two Google Play developer accounts of our own, and 32 of our and our clients' games and apps are live on Google Play.",
      speed: "Your check arrives within 24 hours. One indie game went from a finishing list to both stores in 2 weeks.",
      effort: "You send the build. We port it, test it, submit it and answer the reviewers.",
    },
    steps: [
      {
        title: "Send us the build",
        body: "An APK, an Xcode project, the Unity project or a TestFlight link, and which stores you want to be in.",
        youDo: "About 5 minutes",
        cost: "Free",
      },
      {
        title: "Get your Store-Readiness Check",
        body: "Within 24 hours, in writing: everything that would block review, and the price. If the build is bug-free and performance-ready, it's the flat fee.",
        youDo: "Read it, decide",
        cost: "Free",
      },
      {
        title: "We port, test and submit",
        body: "Android and iOS builds, tested, then submitted under your developer accounts. We handle the back-and-forth with store review.",
        youDo: "Add us to your store accounts",
        cost: `${priceOf("porting")}, or QA at ${hourly} first if the build needs fixes`,
      },
      {
        title: "Live, with eyes on it",
        body: "Analytics and crash reporting come set up, and bugs in our port are fixed free for 14 days. Later updates are hourly, only when you ask.",
        youDo: "Share the store link",
        cost: `${hourly}, only if you want more`,
      },
    ],
    obstacles: [
      { worry: "Store review keeps rejecting it.", fix: "The check lists the reasons before you submit, and we answer the reviewers for you." },
      { worry: "I can't build or test the iOS version myself.", fix: "We build it, test it and get it through App Store review." },
      { worry: "I don't know what this will cost.", fix: `A flat ${priceOf("porting").replace(" flat", "")} when the build is ready. If it isn't, the check tells you exactly what needs fixing first.` },
      { worry: "I don't want to lose control of my game.", fix: "It goes live under your own developer accounts, never ours." },
    ],
    included: [
      "Android and iOS builds from your project",
      "Testing before submission",
      "Store forms: privacy, data safety, permissions, content rating",
      "Submission, and replies to store reviewers",
      "Daily written updates until it's live",
    ],
    bonuses: [fixesBonus(), analyticsBonus],
    price: [
      { label: "Store-Readiness Check", value: "Free" },
      { label: "Porting and submission", value: priceOf("porting") },
      { label: "QA, if the build needs fixes first", value: priceOf("qa") },
    ],
    proof: ["finish-and-launch-indie-game-both-stores"],
  },

  {
    key: "no-team",
    lane: "game",
    slug: "game-development-from-idea",
    service: "full-cycle",
    serviceName: "Full-Cycle Game Development",
    pain: "I have a game idea, but no team.",
    shortName: "Build a game from an idea",
    metaTitle: "Game Development Services: Your Idea at a Fixed Price",
    metaDescription:
      "Game development services for an idea with no team. Free Game Plan in 24 hours, then a Unity prototype in 4 weeks from $5,000, at a price fixed up front.",
    headline: "Game development services that take your idea to a playable build, at a price fixed before we start",
    subhead:
      "Send us the idea. Within 24 hours you get a written Game Plan: the core loop, what goes in the first version, which tier fits and the fixed price. Free.",
    entry: {
      name: "Free Game Plan",
      send: "A paragraph, a design document, sketches or reference games. Anything you have.",
      get: [
        "Your core loop and first-version features, on one page",
        "What to build now and what to leave for later",
        `Which tier fits: ${gameTiers.map((t) => t.name).join(", ")}`,
        "Milestones, a timeline and a fixed price",
      ],
    },
    symptoms: [
      "You have the idea, a document or sketches, but nobody to build it.",
      "Hiring a whole team would cost more than the game.",
      "Freelancers quote by the hour with no end in sight.",
      "You need something playable to show players, publishers or investors.",
    ],
    costOfWaiting:
      "An idea in a document can't be played, pitched or tested. Every month it stays there is a month of player feedback you don't get.",
    value: {
      dream: "A playable game you can show, test and launch, with the code yours.",
      proof: "We built a 1v1 online strategy demo from a studio's design documents. They started showing it and came back for more work.",
      speed: `Your plan arrives within 24 hours. A prototype takes ${gameTiers[0]?.timeframe.toLowerCase() ?? "4 weeks"}, a soft launch build ${gameTiers[1]?.timeframe.toLowerCase() ?? "8 weeks"}.`,
      effort: "You bring the idea and play each build. We do the detailed design, the code, the art integration and the store work.",
    },
    steps: [
      {
        title: "Send us the idea",
        body: "However rough it is. Ask for an NDA and we sign it before you share anything.",
        youDo: "About 15 minutes",
        cost: "Free",
      },
      {
        title: "Get your Game Plan",
        body: "Within 24 hours, in writing: scope, milestones and a fixed price. Say no and keep the plan.",
        youDo: "Read it, decide",
        cost: "Free",
      },
      {
        title: "We build it in milestones",
        body: "A playable build at every milestone, a daily update and a weekly call. If a milestone isn't what we agreed, we fix it before you pay.",
        youDo: "Play each build",
        cost: `Fixed price: ${gameTiers.map(tierLine).join(", ")}`,
      },
      {
        title: "Launch and grow",
        body: "We submit to the stores under your accounts and hand over the full Unity project. Updates after launch are hourly, only when you ask.",
        youDo: "Press publish",
        cost: `${hourly}, only if you want more`,
      },
    ],
    obstacles: [
      { worry: "I can't judge whether a developer is any good.", fix: "You play a build at every milestone, and test it before you pay for it." },
      { worry: "The price will keep growing.", fix: "The price is fixed before work starts. It only changes if you change the scope." },
      { worry: "I don't know what to build first.", fix: "The Game Plan splits it into what's needed now and what can wait." },
      { worry: "Someone could take my idea.", fix: "We sign an NDA before you share it, and the code and assets are yours once each milestone is paid." },
    ],
    included: [
      "Unity development from concept to release",
      "A playable build at every milestone",
      "Ads and in-app purchases (Soft Launch tier and up)",
      "Store submission, under your accounts",
      updatesLine,
      "The full Unity project handed over",
    ],
    bonuses: [fixesBonus(" The Publisher Pitch tier includes 30."), analyticsBonus],
    price: [
      { label: "Game Plan", value: "Free" },
      ...gameTiers.map((t) => ({ label: `${t.name} (${t.timeframe.toLowerCase()})`, value: t.price })),
      { label: "After launch", value: hourly },
    ],
    proof: ["1v1-multiplayer-strategy-demo-from-design-spec"],
  },

  {
    key: "art",
    lane: "game",
    slug: "game-art-animation-vfx",
    service: "art-animation-vfx",
    serviceName: "Art, Animation & VFX",
    pain: "I need art, animation or effects.",
    shortName: "Get game art",
    metaTitle: "Game Art Outsourcing: Art, Animation and VFX per Asset",
    metaDescription:
      "Game art outsourcing without a full build: art, animation and VFX. Get a free Art Brief and Quote in 24 hours, with a fixed price per asset.",
    headline: "Game art outsourcing, priced per asset before anyone draws a line",
    subhead:
      "Send us your references. Within 24 hours you get an asset list, style notes and a fixed price per asset. Free.",
    entry: {
      name: "Free Art Brief and Quote",
      send: "Screenshots, mood boards, games you like, and what you need.",
      get: [
        "A full asset list: characters, environments, animation, effects, UI",
        "Style notes so everything matches",
        "A fixed price per asset or per pack",
        "A delivery schedule",
      ],
    },
    symptoms: [
      "Your game plays well but looks like a prototype.",
      "You need art, but not a whole development team.",
      "Artists quote vaguely, then deliver files that don't work in Unity.",
      "Your assets don't match each other in style.",
    ],
    costOfWaiting:
      "Players judge a game by its store screenshots before they ever play it. Placeholder art loses installs you never even see.",
    value: {
      dream: "Art, animation and effects that match, and work in your Unity project from day one.",
      proof: "We're Unity developers as well as artists. For one indie game we made new splash, loading and game-over screens and reworked the lighting before launch.",
      speed: "Your brief and quote arrive within 24 hours. Delivery dates are in the quote.",
      effort: "You send references. We turn them into an asset list, make the assets and deliver them ready for the engine.",
    },
    steps: [
      {
        title: "Send references",
        body: "Screenshots, mood boards, games you like, and the list of what you need. Ask for an NDA and we sign it first.",
        youDo: "About 10 minutes",
        cost: "Free",
      },
      {
        title: "Get your Art Brief and Quote",
        body: "Within 24 hours: the asset list, style notes and a fixed price for each. Say no and keep the brief.",
        youDo: "Read it, decide",
        cost: "Free",
      },
      {
        title: "We make it in batches",
        body: "We settle the style first, then deliver in agreed batches. If a batch isn't what we agreed, we fix it before you pay.",
        youDo: "Review each batch",
        cost: "Fixed price per asset or pack, from your quote",
      },
      {
        title: "Delivered ready for Unity",
        body: "Source files plus engine-ready assets. Need more later? It's quoted the same way, any time.",
        youDo: "Drop them in",
        cost: "Quoted per asset, only when you want more",
      },
    ],
    obstacles: [
      { worry: "Art quotes are always vague.", fix: "You get a price per asset, in writing, before any work starts." },
      { worry: "The files never work in the engine.", fix: "We build in Unity ourselves, so assets arrive ready to use." },
      { worry: "The style drifts from asset to asset.", fix: "The brief fixes the style first, and every batch is checked against it." },
      { worry: "I only need a little art.", fix: "Art is booked on its own. No full build needed." },
    ],
    included: [
      "Characters, environments and props",
      "Animation and visual effects",
      "UI art: buttons, icons, splash and loading screens",
      "Source files and Unity-ready assets",
      "An update in Slack or Discord at every batch",
    ],
    bonuses: [fixesBonus(" That covers problems with our files in your project.")],
    price: [
      { label: "Art Brief and Quote", value: "Free" },
      { label: "Art, animation and VFX", value: "Fixed price per asset, from your quote" },
    ],
    proof: ["finish-and-launch-indie-game-both-stores"],
  },

  {
    key: "first-version",
    lane: "startup",
    slug: "mvp-development",
    service: "mvp-development",
    serviceName: "MVP Development",
    pain: "I have a startup idea and need a first version.",
    shortName: "Build your first version",
    metaTitle: "MVP Development for Startups at a Fixed Price and Date",
    metaDescription:
      "MVP development for startups. Free Product Scope Sprint in 24 hours, then an MVP from $8,000 in 6 weeks. MVP development cost fixed before work starts.",
    headline: "MVP development for startups: launch your first version at a price and a date you know up front",
    subhead:
      "Send us the idea. Within 24 hours you get a Product Scope report: features, timeline and a fixed price. Free, and yours to keep.",
    entry: {
      name: "Free Product Scope Sprint",
      send: "Your idea, any notes or mockups, and who it's for.",
      get: [
        "The features your first version needs, and the ones that can wait",
        "The main screens and how users move through them",
        `Which tier fits: ${mvpTiers.map((t) => t.name).join(", ")}`,
        "Milestones, a timeline and a fixed price",
      ],
    },
    symptoms: [
      "Agencies won't name a price until after three calls.",
      "Your feature list keeps growing and your budget doesn't.",
      "You need something real to show users or investors.",
      "You can't tell a good developer from a smooth talker.",
    ],
    costOfWaiting:
      "Every month without a first version is a month without real users telling you what to build next.",
    value: {
      dream: "A working first version in users' hands, with the code yours.",
      proof: "We took over a learning app at 95% done, finished it and stayed on for 20 months. It now has 1M+ downloads on Google Play.",
      speed: `Your scope arrives within 24 hours. A ${mvpTiers[0]?.name ?? "Validation MVP"} takes ${mvpTiers[0]?.timeframe.toLowerCase() ?? "6 weeks"}, a ${mvpTiers[1]?.name ?? "Growth MVP"} ${mvpTiers[1]?.timeframe.toLowerCase() ?? "10 weeks"}.`,
      effort: "You explain the idea and try each build. We scope it, design it, build it and submit it.",
    },
    steps: [
      {
        title: "Send us the idea",
        body: "A few paragraphs, notes or mockups, and who it's for. Ask for an NDA and we sign it first.",
        youDo: "About 15 minutes",
        cost: "Free",
      },
      {
        title: "Get your Product Scope report",
        body: "Within 24 hours, in plain English: features, screens, milestones and a fixed price. Say no and keep the report.",
        youDo: "Read it, decide",
        cost: "Free",
      },
      {
        title: "We build it in milestones",
        body: "A working build at every milestone, a daily update and a weekly call. If a milestone isn't what we agreed, we fix it before you pay.",
        youDo: "Try each build",
        cost: `Fixed price: ${mvpTiers.map(tierLine).join(", ")}`,
      },
      {
        title: "Launch, and keep the same team",
        body: "We submit it to the stores and hand over the code. After launch, the same people can stay on by the hour, only when you need them.",
        youDo: "Invite your first users",
        cost: `${hourly}, only if you want more`,
      },
    ],
    obstacles: [
      { worry: "Agencies hide the price.", fix: "Prices are on our site, and your scope report gives the exact number before any call." },
      { worry: "Scope creep will blow my budget.", fix: "The price is fixed before work starts. It only changes if you change the scope." },
      { worry: "I'm not technical.", fix: "The report is in plain English, and you try a working build at every milestone." },
      { worry: "What happens after launch?", fix: "The team that built it can stay on by the hour, so nobody has to learn your code from scratch." },
    ],
    included: [
      "Product scope and user flow",
      "App design and development",
      "Backend and database",
      "Payments and App Store submission (Growth MVP and up)",
      updatesLine,
      "Full source code handed over",
    ],
    bonuses: [fixesBonus(" The Scale-Ready tier includes 60 days of maintenance."), analyticsBonus],
    price: [
      { label: "Product Scope Sprint", value: "Free" },
      ...mvpTiers.map((t) => ({ label: `${t.name} (${t.timeframe.toLowerCase()})`, value: t.price })),
      { label: "After launch", value: hourly },
    ],
    proof: ["rescue-95-percent-done-unity-learning-app", "3d-world-realtime-backend-takeover"],
  },

  {
    key: "more-hands",
    lane: "startup",
    slug: "dedicated-product-team",
    service: "dedicated-product-team",
    serviceName: "Dedicated Product Team & AI Features",
    pain: "My product is live and needs more hands.",
    shortName: "Add developers to your product",
    metaTitle: "Dedicated App Developers for Startups, by the Hour",
    metaDescription:
      "Product live and backlog growing? Get a free Release Plan in 24 hours, then developers who join your team at $30/hour, with AI features quoted per feature.",
    headline: "Ship your next releases faster, without hiring a full-time team",
    subhead:
      "Send us the product and your backlog. Within 24 hours you get a Release Plan: what we'd take first, the hours each item needs, and where AI would actually help. Free.",
    entry: {
      name: "Free Release Plan",
      send: "Access to the code or a build, and your backlog or roadmap.",
      get: [
        "Which backlog items we'd take first, and why",
        `The hours each one needs, at ${hourly}`,
        "Risks we see in the code or the setup",
        "Where AI features would actually help, with a quote",
      ],
    },
    symptoms: [
      "Your backlog grows faster than you ship.",
      "Your developer left and nobody else knows the code.",
      "Hiring full-time takes months and costs more than the work.",
      "You want AI features but aren't sure where they'd help.",
    ],
    costOfWaiting:
      "Every release you push back is a feature your users are still waiting for, and some of them won't wait.",
    value: {
      dream: "Releases going out on schedule, built by people who already know your code.",
      proof: "Two startups whose developers left handed us their code. One kept us for 20 months, the other hired us again straight after.",
      speed: "Your plan arrives within 24 hours, and work starts as soon as you say yes.",
      effort: "You set the priorities. We take the tickets, ship them and report every day.",
    },
    steps: [
      {
        title: "Send us the product",
        body: "Access to the code or a build, and your backlog or roadmap. Ask for an NDA and we sign it first.",
        youDo: "About 15 minutes",
        cost: "Free",
      },
      {
        title: "Get your Release Plan",
        body: "Within 24 hours, in writing: what to ship first and the hours each item needs. Say no and keep the plan.",
        youDo: "Read it, decide",
        cost: "Free",
      },
      {
        title: "We join your team",
        body: "We work in your tools and your sprints, with a daily written update and a weekly call. Hours go up or down with your roadmap.",
        youDo: "Set priorities",
        cost: `${hourly}, for the hours worked`,
      },
      {
        title: "Add AI where it pays",
        body: "When there's a clear use for it, we add AI features to the product you already have, quoted one feature at a time.",
        youDo: "Approve each quote",
        cost: "Quoted per feature",
      },
    ],
    obstacles: [
      { worry: "Nobody understands the old code.", fix: "Taking over code someone else wrote is most of what we do. The plan names the risks first." },
      { worry: "Hiring takes months.", fix: "We start as soon as you say yes. No recruiting, no notice periods." },
      { worry: "I can't commit to full-time.", fix: "Hours flex with your roadmap, and you pay only for the hours worked." },
      { worry: "Time zones will slow us down.", fix: "We overlap with Europe and US mornings, and you get a written update every day." },
    ],
    included: [
      "Developers who work in your tools and sprints",
      "Takeover of code someone else wrote",
      "New features, fixes and releases",
      "AI features, quoted one at a time",
      updatesLine,
    ],
    bonuses: [fixesBonus(), analyticsBonus],
    price: [
      { label: "Release Plan", value: "Free" },
      { label: "Dedicated team", value: priceOf("dedicated-product-team") },
      { label: "AI features", value: "Quoted per feature" },
    ],
    proof: ["rescue-95-percent-done-unity-learning-app", "3d-world-realtime-backend-takeover"],
  },
];

export const laneBase: Record<Lane, { path: string; name: string }> = {
  game: { path: "/game-development-outsourcing", name: "Game Development" },
  startup: { path: "/startup-app-development", name: "Startup App Development" },
};

export function offerHref(o: Pick<ProblemOffer, "lane" | "slug">) {
  return `${laneBase[o.lane].path}/${o.slug}`;
}

/** Review form value for "Something else, or not sure". */
export const NOT_SURE = "other";

/** Link to the free review form, with this offer's problem already picked. */
export function offerReviewHref(o: Pick<ProblemOffer, "key">) {
  return `/estimator?offer=${o.key}`;
}

/**
 * Older links to the review form name a service line (?service=porting) rather
 * than an offer. Map each one to the offer that sells it.
 */
const offerForService: Record<string, string> = {
  "co-development": "stuck",
  porting: "not-in-stores",
  qa: "not-in-stores",
  "full-cycle": "no-team",
  "art-animation-vfx": "art",
  "mvp-development": "first-version",
  "product-scope-sprint": "first-version",
  "dedicated-product-team": "more-hands",
  "ai-feature-integration": "more-hands",
};

export function offerKeyForService(service: string) {
  return offerForService[service];
}

export function getOffersByLane(lane: Lane) {
  return problemOffers.filter((o) => o.lane === lane);
}

export function getOffer(lane: Lane, slug: string) {
  return problemOffers.find((o) => o.lane === lane && o.slug === slug);
}

export function getOfferByKey(key: string) {
  return problemOffers.find((o) => o.key === key);
}
