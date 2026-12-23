"use client";

import { useSyncExternalStore } from "react";
import { isWinter } from "@/config/winter";

// Winter decoration for the navy sections. Everything here is aria-hidden,
// absolutely positioned (no layout shift), ignores the pointer and sits behind
// the text. The pages are static, so the date is checked in the visitor's
// browser: that's what lets the season end on time without a rebuild.
// The parent section needs `relative isolate overflow-hidden`. The scene sits at
// z -5: above the sections' own glows (z -10), which would tint the snowdrift.

const subscribe = () => () => {};
const useWinter = () =>
  useSyncExternalStore(subscribe, () => isWinter(), () => false);

/* ── String lights ─────────────────────────────────────────────────────── */

const SWAG = 240;
const SWAGS = 16;
const SAG = 44;
const bulbColors = ["var(--gold-bright)", "#ffffff", "var(--gold-bright)", "#a9b8f5"];

const wire = Array.from(
  { length: SWAGS },
  (_, i) => `M${i * SWAG} 0q${SWAG / 2} ${SAG} ${SWAG} 0`,
).join("");

const bulbs = Array.from({ length: SWAGS * 4 }, (_, i) => {
  const t = (i % 4) / 4 + 0.125;
  return {
    x: (Math.floor(i / 4) + t) * SWAG,
    y: 2 * t * (1 - t) * SAG,
    color: bulbColors[i % 4],
    delay: `${-((i * 7) % 10) * 0.4}s`,
  };
});

function Lights() {
  return (
    <svg
      width={SWAG * SWAGS}
      height="48"
      className="absolute top-0 left-1/2 max-w-none -translate-x-1/2"
    >
      <path d={wire} fill="none" stroke="white" strokeOpacity="0.28" strokeWidth="1.25" />
      {bulbs.map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
          <rect x="-2" y="-1" width="4" height="4" rx="1" fill="#6f789f" />
          <g className="winter-twinkle" style={{ fill: b.color, animationDelay: b.delay }}>
            <circle cy="8" r="11" opacity="0.16" />
            <ellipse cy="8" rx="3.6" ry="5.2" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/* ── Snowy hills with pines ────────────────────────────────────────────── */

// [x, base y, height] in the 1920x120 drawing; denser at the edges so the
// middle stays quiet behind the buttons.
const pines: [x: number, y: number, h: number][] = [
  [40, 100, 62], [92, 102, 84], [146, 100, 54], [214, 97, 70], [262, 96, 44],
  [420, 94, 40], [468, 95, 58], [640, 99, 36], [760, 101, 46], [806, 101, 32],
  [1100, 96, 36], [1150, 95, 52], [1310, 95, 42], [1450, 98, 60], [1500, 99, 40],
  [1640, 100, 72], [1694, 101, 50], [1752, 101, 88], [1812, 100, 58], [1872, 99, 74],
];

function pine(x: number, y: number, h: number) {
  const tier = (top: number, bottom: number, w: number) =>
    `M${x} ${y - h * top}L${x + h * w} ${y - h * bottom}H${x - h * w}Z`;
  return tier(1, 0.6, 0.17) + tier(0.78, 0.32, 0.24) + tier(0.52, 0, 0.31);
}

function snowTip(x: number, y: number, h: number) {
  const w = h * 0.085;
  const low = y - h * 0.8;
  return `M${x} ${y - h}L${x + w} ${low}L${x + w * 0.3} ${low - h * 0.03}L${x} ${low + h * 0.03}L${x - w * 0.4} ${low - h * 0.03}L${x - w} ${low}Z`;
}

const pinePath = pines.map((p) => pine(...p)).join("");
const tipPath = pines.map((p) => snowTip(...p)).join("");
const drift =
  "M0 98C160 78 300 88 470 98S800 112 980 100S1290 84 1460 96S1780 108 1920 90";

function Hills({ ground }: { ground: string }) {
  return (
    <svg
      viewBox="0 0 1920 120"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-x-0 -bottom-px h-[110px] w-full"
    >
      <path d="M0 78C260 48 460 96 760 84S1300 62 1520 80S1800 66 1920 60V120H0Z" fill="var(--navy)" opacity="0.55" />
      <path d={pinePath} fill="#35416f" />
      <path d={tipPath} fill="#dfe5fb" opacity="0.8" />
      <path d={`${drift}V120H0Z`} fill={ground} />
      <path d={drift} fill="none" stroke="#e8ecfb" strokeOpacity="0.75" strokeWidth="2.5" />
    </svg>
  );
}

/* ── The scene ─────────────────────────────────────────────────────────── */

export function WinterScene({
  lights = false,
  snow = false,
  ground,
}: {
  lights?: boolean;
  snow?: boolean;
  /** Colour of whatever comes right below, so the snowdrift runs into it. */
  ground?: string;
}) {
  if (!useWinter()) return null;
  return (
    <div
      aria-hidden="true"
      className="winter-in pointer-events-none absolute inset-0 -z-[5] overflow-hidden"
    >
      {snow && (
        <>
          <div className="winter-snow winter-snow-far" />
          <div className="winter-snow winter-snow-mid" />
          <div className="winter-snow winter-snow-near" />
        </>
      )}
      {ground && <Hills ground={ground} />}
      {lights && <Lights />}
    </div>
  );
}

/** A little snow settled on top of a rounded tile. Parent must be `relative`. */
export function SnowCap({ flip = false }: { flip?: boolean }) {
  if (!useWinter()) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 30"
      className={`winter-in pointer-events-none absolute inset-x-0 -top-[6%] z-10 w-full ${flip ? "-scale-x-100" : ""}`}
    >
      <path
        d="M7 20C6 11 16 6 26 6C36 1 50 2 58 4C70 1 82 4 86 8C94 10 96 17 93 21C90 25 86 20 82 18C78 17 77 25 72 25C67 25 67 16 61 16C55 16 55 21 50 21C45 21 45 15 38 15C31 15 32 28 26 28C20 28 21 18 16 18C12 18 10 25 7 20Z"
        fill="#f4f6ff"
      />
      <path d="M20 10C34 5 60 6 82 10" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
