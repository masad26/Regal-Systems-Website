// Copy for the Scary Neighbor case study. It has its own page layout (media,
// before/after map) instead of an entry in content/case-studies.ts, because it
// has no client quote, team size or timeframe to fill those fields.

export const scaryNeighbor = {
  slug: "scary-neighbor-10-stops-to-2",
  title: "Player Retention Case Study: 10 Stops Between Levels Cut to 2",
  description:
    "Scary Neighbor had over 500,000 downloads but kept about 2% of players to day seven. We played it through and cut the stops between levels from 10 to 2.",
};

export const SCARY_NEIGHBOR_HREF = `/case-studies/${scaryNeighbor.slug}`;
export const SCARY_NEIGHBOR_MEDIA = "/case-studies/scary-neighbor";

export type Shot = {
  file: string;
  alt: string;
  caption: string;
  /** Which part of the wide screenshot to keep when it is cropped. */
  position?: string;
};

export const storyShots: Shot[] = [
  { file: "s1.jpg", alt: "The ball inside the neighbor's house, seen through the window", caption: "Your ball lands in the neighbor's house." },
  { file: "s2.jpg", alt: "The neighbor shouting: Get out from here!", caption: "He won't give it back." },
  { file: "s3.jpg", alt: "The boy alone in the bedroom", caption: "Then your cousin goes missing." },
];

export const beforeShots: Shot[] = [
  { file: "b0.jpg", alt: "The player finds the cousin's bag on the roof", caption: "You find the bag", position: "60% 50%" },
  { file: "b1.jpg", alt: "Level complete panel", caption: "1. Level complete", position: "100% 50%" },
  { file: "b2.jpg", alt: "Loading screen", caption: "2. Loading", position: "100% 50%" },
  { file: "b3.jpg", alt: "Main menu covered by an Unlock Everything offer", caption: "3. Main menu, with an offer on top", position: "100% 50%" },
  { file: "b4.jpg", alt: "Second loading screen", caption: "4. Loading again", position: "100% 50%" },
  { file: "b5.jpg", alt: "Level selection screen", caption: "5. Level selection", position: "65% 50%" },
  { file: "b6.jpg", alt: "Level objective panel", caption: "6. Level objective", position: "100% 50%" },
  { file: "b7.jpg", alt: "Remove Ads offer", caption: "7. Remove Ads offer", position: "100% 50%" },
];

export const afterShots: Shot[] = [
  { file: "a0.jpg", alt: "The player finds the cousin's bag on the roof", caption: "You find the bag", position: "60% 50%" },
  { file: "a1.jpg", alt: "Objectives list on screen with the first item ticked", caption: "The next objective appears", position: "0 50%" },
  { file: "a2.jpg", alt: "The player on the roof", caption: "You climb back up", position: "0 50%" },
  { file: "a3.jpg", alt: "The broken window", caption: "You reach the window", position: "0 50%" },
];

/** One task per old level, in story order. */
export const storyTasks = [
  "Find the cousin's bag",
  "Get in through the broken window",
  "Open the garage",
  "Switch off the cameras",
  "Get the key, enter the house",
  "Take the bracelet home",
  "Get past the guard dog",
  "Search upstairs",
  "Find the shoe",
  "Deal with the neighbor in his bedroom",
  "Photograph the evidence board",
];

/** First and last old level (1-based) that each new mission replaced. */
export const missions: [number, number][] = [
  [1, 2],
  [3, 5],
  [6, 11],
];

export const puzzleFixes: {
  title: string;
  text: string;
  before: Shot;
  after: Shot;
}[] = [
  {
    title: "The player finds the answer",
    text: "Cutscenes used to show each task being solved before the player could move. For the garage, that meant showing the door code. Now the code is under dirt on the wall, and the player has to find it and wipe it clean.",
    before: { file: "old-code.jpg", alt: "Cutscene showing the number 004 beside the front door", caption: "a cutscene gives away the code." },
    after: { file: "new-code.jpg", alt: "Player's hand wiping dirt off the wall to reveal the code", caption: "the player uncovers it." },
  },
  {
    title: "Help is there when you ask for it",
    text: "The cutscenes that explained each task moved behind a hint button. A stuck player can watch a rewarded ad to see how it's done. Everyone else gets to work it out, and the studio gets an ad placement that players choose.",
    before: { file: "old-cut.jpg", alt: "Cutscene with the instruction: Go to main door and read the code from there", caption: "everyone is shown what to do." },
    after: { file: "new-hint.jpg", alt: "Objectives list with a light bulb hint button marked AD", caption: "the light bulb shows it on request." },
  },
];
