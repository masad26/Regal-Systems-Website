import Image from "next/image";
import Link from "next/link";
import { trackRecord, shippedGames } from "@/content/shipped-games";
import { SCARY_NEIGHBOR_HREF } from "@/content/scary-neighbor";
import { auditOffer } from "@/config/d1-audit";
import { CountUp } from "@/components/marketing/count-up";

function GameTile({ g, hidden }: { g: (typeof shippedGames)[number]; hidden?: boolean }) {
  return (
    <li className="w-36 shrink-0" aria-hidden={hidden || undefined}>
      <a
        href={g.playUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        data-event="home_shipped_game_click"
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

export function HomeProofStrip() {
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
            <GameTile key={g.icon} g={g} />
          ))}
          {shippedGames.map((g) => (
            <GameTile key={`${g.icon}-copy`} g={g} hidden />
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center gap-3 px-7 text-center text-sm text-text-muted">
        <p className="max-w-xl text-pretty">
          Scary Neighbor had 500,000+ downloads but lost players between
          levels. We cut the stops between levels from 10 to 2.{" "}
          <Link
            href={SCARY_NEIGHBOR_HREF}
            data-event="home_proof_case_study_click"
            className="font-semibold whitespace-nowrap text-brand underline underline-offset-4 dark:text-gold"
          >
            Read the case study
          </Link>
        </p>
        {auditOffer.upworkUrl && (
          <p>
            <a
              href={auditOffer.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-event="home_upwork_click"
              className="font-semibold text-brand underline underline-offset-4 dark:text-gold"
            >
              See our Upwork reviews
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{" "}
            <span aria-hidden="true">↗</span>
          </p>
        )}
      </div>
    </section>
  );
}
