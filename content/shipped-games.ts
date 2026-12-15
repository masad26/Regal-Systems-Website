// Proof data for the homepage track-record strip (components/marketing/home-proof-strip.tsx).
//
// Source: the Google Play listings on our two studio accounts (17th Game Street,
// Fork Studio) plus client apps we built, checked 2026-12-15. Download figures
// are Google Play's own "X+" floors, so totals are conservative. Re-check the
// listings before raising any number here.

export const trackRecord = [
  { value: "1.8M+", label: "Downloads across the games and apps we shipped" },
  { value: "32", label: "Games and apps live on Google Play" },
  { value: "$300K+", label: "Earned from client work since 2018" },
  { value: "Top Rated", label: "Upwork agency status" },
];

export type ShippedGame = {
  name: string;
  /** Download floor from Google Play, or a short genre line where the count is small. */
  detail: string;
  icon: string;
  playUrl: string;
};

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

// First six are the biggest; the rest (all 10K+ downloads) fill the moving row
// on the homepage and the icon wall in the hero.
export const shippedGames: ShippedGame[] = [
  {
    name: "Arabic Unlocked",
    detail: "1M+ downloads",
    icon: "/games/arabic-unlocked.png",
    playUrl: play("com.utglobal.arabicunlocked"),
  },
  {
    name: "Scary Neighbor",
    detail: "500K+ downloads",
    icon: "/games/scary-neighbor.jpg",
    playUrl: play("com.gs.scaryneighbor.escapegame"),
  },
  {
    name: "Spider Rope Hero",
    detail: "100K+ downloads",
    icon: "/games/spider-rope-crime-city-hero.jpg",
    playUrl: play("com.gs.superhero.flyingspider.game"),
  },
  {
    name: "Car Trade Dealer",
    detail: "100K+ downloads",
    icon: "/games/car-trade-dealer.png",
    playUrl: play("com.fs.cardealer.jobsimulator.cargame"),
  },
  {
    name: "Tyre Shop Mechanic",
    detail: "50K+ downloads",
    icon: "/games/tyre-shop-car-mechanic.png",
    playUrl: play("com.gs.carmechanic.tireshop.carrepair.offlinegame"),
  },
  {
    name: "Going Nowhere Fast",
    detail: "Indie arcade game",
    icon: "/games/going-nowhere-fast.jpg",
    playUrl: play("com.OBKStudios.GoingNowhereFast"),
  },
  {
    name: "Scary Neighbor Prank",
    detail: "50K+ downloads",
    icon: "/games/scary-neighbor-prank.webp",
    playUrl: play("com.gs.crazy.neighbor.pranks.escape.games"),
  },
  {
    name: "City Gangster Bike",
    detail: "10K+ downloads",
    icon: "/games/city-gangster-bike-drive.webp",
    playUrl: play("com.gs.city.gangster.bike.drive"),
  },
  {
    name: "Cinema Security",
    detail: "10K+ downloads",
    icon: "/games/cinema-security.webp",
    playUrl: play("com.fs.cinemasecurity.simulator.game"),
  },
  {
    name: "Fruit Matching",
    detail: "10K+ downloads",
    icon: "/games/fruit-matching.webp",
    playUrl: play("com.fs.fruitcutgame.offline.games"),
  },
  {
    name: "Animal Hunting 3D",
    detail: "10K+ downloads",
    icon: "/games/animal-hunting.webp",
    playUrl: play("com.gs.animalhunting.snipershooter.animalshooting.offlinegame"),
  },
  {
    name: "Airplane Strike",
    detail: "10K+ downloads",
    icon: "/games/airplane-strike.webp",
    playUrl: play("com.fs.airplane.strike.adventure.games"),
  },
];
