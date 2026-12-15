// Small line icons for the homepage "Start with the problem you have" cards.
// Decorative only: each card's text says the same thing.

const paths: Record<string, React.ReactNode> = {
  // Wrench: a stuck project that needs fixing.
  stuck: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.6 17.2a1.6 1.6 0 0 0 2.3 2.3l5.7-5.7a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.1-.6-.6-2.1 2.5-2.5Z" />
  ),
  // Coins: not earning yet.
  "not-earning": (
    <>
      <ellipse cx="9" cy="7" rx="5" ry="2.5" />
      <path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" />
      <path d="M10 15.6c.9.6 2.4.9 4 .9 2.8 0 5-1.1 5-2.5v-4c0-1.2-1.6-2.2-3.8-2.4" />
      <path d="M19 14v4c0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5v-1.5" />
    </>
  ),
  // Rocket: ready to launch.
  "not-in-stores": (
    <>
      <path d="M12 15l-3-3c1.5-4.5 4.5-7.5 10-8-.5 5.5-3.5 8.5-8 10Z" />
      <path d="M9 12H5.5l2-3.5H11M12 15v3.5l3.5-2V13" />
      <path d="M6.5 17.5c-1 .5-1.5 2-1.5 2s1.5-.5 2-1.5" />
      <circle cx="15" cy="9" r="1.3" />
    </>
  ),
  // Light bulb: an idea.
  "no-team": (
    <>
      <path d="M9 17h6M10 20.5h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
    </>
  ),
  // Paint brush: art.
  art: (
    <>
      <path d="M19.5 4.5 11 13" />
      <path d="M11 13c-2-.5-4 .5-4.5 2.5-.4 1.7-1.5 2.8-3 3.5 3 .8 6.5.3 8-1.5 1.2-1.4 1-3.5-.5-4.5Z" />
      <path d="M17.5 3.5l3 3" />
    </>
  ),
  // Stacked layers: a first version of a product.
  "first-version": (
    <>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  // Two people: more hands on the team.
  "more-hands": (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.5c1.8.9 3 2.8 3 5" />
    </>
  ),
};

export function ProblemIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
