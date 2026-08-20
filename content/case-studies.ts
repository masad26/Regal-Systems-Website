// Interim static content source. Once Payload's CaseStudies collection ships
// (see .claude/rules/architecture.md), this is replaced by a local-API fetch;
// the field shape here is kept 1:1 with that collection so the swap is
// mechanical, not a rewrite.

export type CaseStudy = {
  slug: string;
  lane: "game" | "startup";
  serviceLine: string;
  title: string;
  description: string;
  metric: string;
  timeframe: string;
  teamSize: string;
  platformEngine: string;
  clientName: string;
  clientLocation: string;
  clientDesignation: string;
  projectName: string;
  links?: { label: string; href: string }[];
  quote: string;
  narrative: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "co-dev-two-platform-launch-2-weeks",
    lane: "game",
    serviceLine: "Co-Development & Production Support",
    title: "Co-Development Case Study: Launched Across 2 Platforms in 2 Weeks",
    description:
      "Regal Systems took a mobile game from open bugs to a simultaneous App Store and Google Play launch in 2 weeks, fully optimized for peak performance.",
    metric: "Launched across 2 major platforms",
    timeframe: "2 Weeks",
    teamSize: "1 Developer",
    platformEngine: "Unity",
    clientName: "Kanso Ogbolu",
    clientLocation: "Haarlem, North Holland, Netherlands",
    clientDesignation:
      "Animation Director, Story-driven Visual Solutions for Brands, Products & Filmmakers",
    projectName: "Going Nowhere Fast",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.OBKStudios.GoingNowhereFast",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/az/app/going-nowherefast/id6738996434",
      },
    ],
    quote:
      "I had the pleasure of working with Regal Systems to bring my vision for the mobile game, GOING NOWHERE FAST, to completion. They leveraged their expertise to seamlessly guide me through the entire App Store and Google Play launch process, thoroughly eliminating bugs and ensuring the game was fully optimized for peak performance. Their professionalism and strong work ethic are top-tier. I highly recommend Regal Systems and fully intend to collaborate with them on future projects.",
    narrative:
      "The client had a mobile game vision but faced the critical challenge of preparing it for simultaneous launch across two major app stores while managing technical issues. We tackled this head-on by conducting thorough bug fixes, refining animation performance, and guiding the entire App Store and Google Play submission and optimization process. The result: a fully polished game successfully launched on both platforms with peak performance, ready for players.",
  },
  {
    slug: "full-cycle-two-games-two-platforms-8-weeks",
    lane: "game",
    serviceLine: "Full-Cycle Game Development",
    title: "Full-Cycle Game Development Case Study: 2 Games, 2 Platforms in 8 Weeks",
    description:
      "Regal Systems built and shipped 2 versions of a mobile merge game across Android and iOS in 8 weeks, market-ready at launch.",
    metric: "2 versions across 2 platforms",
    timeframe: "8 Weeks",
    teamSize: "1 Developer",
    platformEngine: "Unity",
    clientName: "Tim Thornton",
    clientLocation: "City of Cape Town, Western Cape, South Africa",
    clientDesignation: "Product & Marketing Executive, Scaling AI & Fintech Ventures",
    projectName: "Dropper",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.smartberry.merge_fruits",
      },
    ],
    quote:
      "Regal Systems helped me build a high quality mobile game in under 2 weeks. Additionally, they went out of their way to help with all the admin work of submitting the product and resolving issues. I would highly recommend working with Regal Systems.",
    narrative:
      "The client wanted engaging casual merge-mechanics games but needed proven concepts. We developed the Dropper Game for both Android and iOS, then created a fruit-themed variant, delivering two complete games optimized for mobile. Both versions featured intuitive drop-and-merge gameplay that kept players engaged. The result: two market-ready titles ready for launch.",
  },
  {
    slug: "full-cycle-five-game-html5-suite-12-weeks",
    lane: "game",
    serviceLine: "Full-Cycle Game Development",
    title: "Full-Cycle Game Development Case Study: A 5-Game HTML5 Suite in 12 Weeks",
    description:
      "Regal Systems engineered a 5-game HTML5 casino suite in 12 weeks, giving the client a fully integrated multi-game web platform.",
    metric: "5 games in one suite",
    timeframe: "12 Weeks",
    teamSize: "1 Developer",
    platformEngine: "HTML5",
    clientName: "Tim Thornton",
    clientLocation: "City of Cape Town, Western Cape, South Africa",
    clientDesignation: "Product & Marketing Executive, Scaling AI & Fintech Ventures",
    projectName: "Poker Game",
    links: [
      { label: "Live demo", href: "https://auto-poker-html5-new-ui.netlify.app/" },
    ],
    quote:
      "Regal Systems helped me build a high quality mobile game in under 2 weeks. Additionally, they went out of their way to help with all the admin work of submitting the product and resolving issues. I would highly recommend working with Regal Systems.",
    narrative:
      "The client needed to expand their casino platform with diverse, web-based gaming options. We engineered a complete suite of 5 HTML5 games, each built with authentic casino mechanics and optimized for web performance. The result: a fully integrated multi-game platform that gave the client immediate options to diversify player engagement and revenue.",
  },
  {
    slug: "co-dev-ongoing-unity-partnership",
    lane: "game",
    serviceLine: "Co-Development & Production Support",
    title: "Co-Development Case Study: An Ongoing Multi-Project Unity Partnership",
    description:
      "An ongoing Unity co-development partnership: Regal Systems has built multiple iOS and Android games for Tapiki, LLC with a 2-3 developer team.",
    metric: "Ongoing partnership: multi-project collaboration",
    timeframe: "Ongoing support and development",
    teamSize: "2-3 Developers",
    platformEngine: "Unity / Native Mobile App Development",
    clientName: "Brian Dote",
    clientLocation: "Waipahu, Hawaii, United States",
    clientDesignation: "Founder / Lead Developer, Tapiki, LLC.",
    projectName: "Tapiki, LLC.",
    quote:
      "Regal Systems Team is exceptional. We have worked together on various Unity games for iOS and Android. Their experience and expertise were just what we needed. Easy to work with, great communication skills, ability to hop on Zoom calls to diagnose issues and troubleshoot, etc. Looking forward to continued collaborations on future projects!",
    narrative:
      "The client needed a reliable partner to develop multiple Unity games across iOS and Android with consistent quality and responsive support. We delivered exactly that, building various games across both platforms while establishing a foundation of clear communication, proactive troubleshooting, and collaborative problem-solving through regular calls and diagnostics. The result: a trusted long-term partnership with proven expertise, strong team dynamics, and a clear trajectory for continued projects ahead.",
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getCaseStudiesByLane(lane: CaseStudy["lane"]) {
  return caseStudies.filter((cs) => cs.lane === lane);
}
