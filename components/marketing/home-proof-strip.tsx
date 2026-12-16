import Image from "next/image";
import Link from "next/link";
import { trackRecord, shippedGames } from "@/content/shipped-games";
import { SCARY_NEIGHBOR_HREF } from "@/content/scary-neighbor";
import { upworkUrl } from "@/config/contact";
import { CountUp } from "@/components/marketing/count-up";

function GameTile({ g, hidden, source }: { g: (typeof shippedGames)[number]; hidden?: boolean; source: string }) {
  return (
    <li className="w-36 shrink-0" aria-hidden={hidden || undefined}>
      <a
        href={g.playUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        data-event={`${source}_shipped_game_click`}
        className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <Image
          src={g.icon}
          alt=""
          width={88}
          height={88}
          sizes="88px"
          className="mb-3 h-[88px] w-[88px] rounded-[22%] border border-border shadow-md transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] group-hover:shadow-xl"
        />
        <span className="text-[0.82rem] leading-snug font-semibold group-hover:underline group-hover:underline-offset-4">
          {g.name}
          <span className="sr-only"> on Google Play (opens in a new tab)</span>
        </span>
        <span className="mt-0.5 font-mono text-[0.72rem] text-text-muted">{g.detail}</span>
      </a>
    </li>
  );
}

// `source` prefixes the analytics event names, so clicks on the homepage and
// the game lane page stay apart in PostHog.
export function HomeProofStrip({ source = "home" }: { source?: string }) {
  return (
    <section aria-labelledby="track-record-heading" className="border-b border-border py-16">
      <div className="mx-auto max-w-6xl px-7">
        <h2
          id="track-record-heading"
          className="mb-7 text-center font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase"
        >
          Track record
        </h2>

        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border shadow-sm md:grid-cols-4">
          {trackRecord.map((s) => (
            <div
              key={s.label}
              className="group relative flex flex-col-reverse justify-end overflow-hidden bg-surface p-5 transition-colors hover:bg-gold-soft/50 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
              />
              <dt className="text-[0.8rem] leading-relaxed text-text-muted">{s.label}</dt>
              <dd className="mb-1.5 font-mono text-2xl font-bold text-brand sm:text-3xl dark:text-gold">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mt-12 mb-6 px-7 text-center text-sm font-semibold">
        Some of what we shipped on Google Play
      </p>
      {/* Moving row: the list is rendered twice so the loop is seamless; the copy is hidden from assistive tech. */}
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul className="marquee-track flex w-max gap-4 py-2">
          {shippedGames.map((g) => (
            <GameTile key={g.icon} g={g} source={source} />
          ))}
          {shippedGames.map((g) => (
            <GameTile key={`${g.icon}-copy`} g={g} hidden source={source} />
          ))}
        </ul>
      </div>

      {/* Two proof links, given card weight so they don't read as footnotes. Kept
          lighter than the gold review button so they don't compete with it. */}
      <div className="mx-auto mt-14 grid max-w-4xl gap-4 px-7 md:grid-cols-2">
        <Link
          href={SCARY_NEIGHBOR_HREF}
          data-event={`${source}_proof_case_study_click`}
          className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
          />
          <div className="mb-4 flex items-center gap-3">
            <Image
              src="/games/scary-neighbor.jpg"
              alt=""
              width={44}
              height={44}
              sizes="44px"
              className="h-11 w-11 rounded-[22%] border border-border"
            />
            <span className="font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
              Case study
            </span>
          </div>
          <p className="font-mono text-2xl font-bold text-brand sm:text-3xl dark:text-gold">
            10 <span aria-hidden="true">→</span>
            <span className="sr-only">down to</span> 2
          </p>
          <p className="mt-1 flex-1 text-sm text-text-muted text-pretty">
            Scary Neighbor had 500,000+ downloads but lost players between
            levels. We cut the stops between levels from 10 to 2.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 self-start rounded-[3px] border border-brand px-4 py-2 text-sm font-semibold text-brand transition-colors group-hover:bg-brand group-hover:text-white dark:border-gold dark:text-gold dark:group-hover:bg-gold dark:group-hover:text-navy-deep">
            Read the case study
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>

        {upworkUrl && (
          <a
            href={upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-event={`${source}_upwork_click`}
            className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
            />
            <div className="mb-4 flex h-11 items-center">
              <span className="font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
                Client reviews
              </span>
            </div>
            <p className="font-mono text-2xl font-bold text-brand sm:text-3xl dark:text-gold">
              Top Rated
            </p>
            <p className="mt-1 flex-1 text-sm text-text-muted text-pretty">
              40+ projects on Upwork since 2018. Read what clients said after
              the work was done, in their own words.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 self-start rounded-[3px] border border-brand px-4 py-2 text-sm font-semibold text-brand transition-colors group-hover:bg-brand group-hover:text-white dark:border-gold dark:text-gold dark:group-hover:bg-gold dark:group-hover:text-navy-deep">
              See our Upwork reviews
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        )}
      </div>
    </section>
  );
}
