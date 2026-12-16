import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ScaryNeighborVideo } from "@/components/marketing/scary-neighbor-video";
import { Button } from "@/components/ui/button";
import { getOfferByKey, offerReviewHref } from "@/content/problem-offers";
import {
  SCARY_NEIGHBOR_HREF,
  SCARY_NEIGHBOR_MEDIA,
  afterShots,
  beforeShots,
  missions,
  puzzleFixes,
  scaryNeighbor,
  storyShots,
  storyTasks,
  type Shot,
} from "@/content/scary-neighbor";
import { articleSchema } from "@/lib/seo/article";
import { JsonLd } from "@/lib/seo/json-ld";

export function generateMetadata(): Metadata {
  const { title, description } = scaryNeighbor;
  return {
    title,
    description,
    alternates: { canonical: SCARY_NEIGHBOR_HREF },
    openGraph: {
      title,
      description,
      url: SCARY_NEIGHBOR_HREF,
      type: "article",
      images: [{ url: `${SCARY_NEIGHBOR_MEDIA}/s2.jpg`, width: 900, height: 436, alt: "Scary Neighbor" }],
    },
    twitter: { card: "summary_large_image", images: [`${SCARY_NEIGHBOR_MEDIA}/s2.jpg`] },
  };
}

const h2 = "mb-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl";
const body = "max-w-2xl text-lg leading-relaxed text-text-muted text-pretty";
const wrap = "mx-auto max-w-6xl px-4 sm:px-7";

function Figure({
  shot,
  aspect,
  sizes,
  label,
  priority,
}: {
  shot: Shot;
  aspect: string;
  sizes: string;
  label?: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-md ${aspect}`}>
        <Image
          src={`${SCARY_NEIGHBOR_MEDIA}/${shot.file}`}
          alt={shot.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: shot.position }}
        />
      </div>
      <figcaption className="mt-2 text-[0.95rem] leading-snug">
        {label && <b className="font-semibold">{label} </b>}
        {shot.caption}
      </figcaption>
    </figure>
  );
}

function Strip({ shots }: { shots: Shot[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-5">
      {shots.map((s) => (
        <Figure key={s.file} shot={s} aspect="aspect-[3/2]" sizes="(min-width: 768px) 270px, 50vw" />
      ))}
    </div>
  );
}

/** The line drawn under a level or mission where the game stops. */
const stopLine =
  "after:absolute after:inset-x-0 after:-bottom-1.5 after:h-1 after:bg-text after:content-['']";

function StoryMap() {
  return (
    <>
      <div className="mt-8 grid max-w-4xl grid-cols-[1.5fr_1fr_1fr] gap-x-2.5 gap-y-2 text-sm leading-tight sm:gap-x-6 sm:text-base">
        <p className="font-semibold">Story</p>
        <p className="font-semibold">Before</p>
        <p className="font-semibold">After</p>
        {storyTasks.map((task, i) => (
          <p key={task} className="flex min-h-10 items-center" style={{ gridArea: `${i + 2} / 1` }}>
            {task}
          </p>
        ))}
        {storyTasks.map((task, i) => (
          <p
            key={task}
            className={`relative flex min-h-10 items-center bg-brand-soft px-2 font-medium sm:px-3 ${
              i < storyTasks.length - 1 ? stopLine : ""
            }`}
            style={{ gridArea: `${i + 2} / 2` }}
          >
            Level {i + 1}
          </p>
        ))}
        {missions.map(([first, last], i) => (
          <p
            key={first}
            className={`relative bg-gold px-2 py-2.5 font-semibold text-gold-ink sm:px-3 ${
              i < missions.length - 1 ? stopLine : ""
            }`}
            style={{ gridArea: `${first + 1} / 3 / ${last + 2} / 4` }}
          >
            Mission {i + 1}
          </p>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2 text-sm text-text-muted">
        <span aria-hidden="true" className="h-1 w-7 shrink-0 bg-text" />
        The game stops for menus, loading and offers
      </p>
    </>
  );
}

function StopsBar({ label, value, gold }: { label: string; value: number; gold?: boolean }) {
  return (
    <div>
      <p className="mb-1.5 opacity-85">{label}</p>
      <div className={`flex items-center gap-4 ${gold ? "text-[#dcb56c]" : ""}`}>
        <div className="flex-1">
          <div className={`h-10 ${gold ? "bg-[#dcb56c]" : "bg-white/40"}`} style={{ width: `${value * 10}%` }} />
        </div>
        <b className="w-10 text-right font-mono text-3xl">{value}</b>
      </div>
    </div>
  );
}

// Closing call to action: the free first step of the "Make a game earn" offer,
// the closest fit for a retention story (it replaced the /d1-audit link).
const leakOffer = getOfferByKey("not-earning");
const leakReviewHref = leakOffer ? offerReviewHref(leakOffer) : "/estimator";

export default function ScaryNeighborPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border py-16 sm:py-20">
          <div className={wrap}>
            <Link
              href="/case-studies"
              className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted hover:text-text"
            >
              ← All case studies
            </Link>
            <h1 className="mb-5 max-w-3xl text-4xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
              Scary Neighbor had a good story. Panels kept interrupting it.
            </h1>
            <p className={body}>
              The game had over 500,000 downloads on Google Play, but only about
              2% of players were still there on day seven. We played it
              through, kept the story, and cut the stops between levels from 10 to 2.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {storyShots.map((s) => (
                <Figure key={s.file} shot={s} aspect="aspect-video" sizes="(min-width: 640px) 370px, 100vw" priority />
              ))}
            </div>
          </div>
        </section>

        <section className="pt-16 sm:pt-24">
          <div className={wrap}>
            <h2 className={h2}>Before: one clue, then seven panels</h2>
            <p className={body}>
              You climb onto the neighbor&rsquo;s roof and find your
              cousin&rsquo;s bag. Then the level ends, and all of this comes up
              before level 2 starts. Most later levels ended in four panels.
            </p>
            <Strip shots={beforeShots} />
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className={wrap}>
            <h2 className={h2}>After: one clue, then the next one</h2>
            <p className={body}>
              Finding the bag now ticks off an objective on screen, and the next
              task starts in the same place. The player goes straight on to the
              broken window.
            </p>
            <Strip shots={afterShots} />
          </div>
        </section>

        <section className="bg-brand py-16 text-brand-ink sm:py-24 dark:bg-surface dark:text-text">
          <div className={`${wrap} grid gap-12 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-16`}>
            <div className="flex flex-col gap-7">
              <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                The same story, with 2 stops instead of 10
              </h2>
              <StopsBar label="Stops between levels, before" value={10} />
              <StopsBar label="Stops over the same story, after" value={2} gold />
            </div>
            <ScaryNeighborVideo captionClassName="opacity-85" />
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className={wrap}>
            <h2 className={h2}>11 short levels became 3 missions</h2>
            <p className={body}>
              Each small task used to be its own level, so the game kept leaving
              the story. We joined those levels into longer missions.
            </p>
            <StoryMap />
          </div>
        </section>

        <section className="pb-16 sm:pb-24">
          <div className={wrap}>
            <h2 className={h2}>We also gave players more to work out</h2>
            {puzzleFixes.map((f) => (
              <div key={f.title} className="mt-8 border-t border-border pt-7">
                <h3 className="mb-3 text-xl font-bold tracking-tight">{f.title}</h3>
                <p className={body}>{f.text}</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Figure shot={f.before} label="Before:" aspect="aspect-[1100/532]" sizes="(min-width: 640px) 550px, 100vw" />
                  <Figure shot={f.after} label="After:" aspect="aspect-[1100/532]" sizes="(min-width: 640px) 550px, 100vw" />
                </div>
              </div>
            ))}
            <p className="mt-12 max-w-2xl text-sm leading-relaxed text-text-muted">
              Day seven retention before the update is read from the Google
              Analytics chart for version 2.9. Stops were counted from one
              recorded session of each build, up to the same point in the story,
              leaving out one failed attempt in each. Panels were counted in the
              same recording.
            </p>
          </div>
        </section>

        <section className="bg-brand py-16 text-brand-ink sm:py-20 dark:bg-surface dark:text-text">
          <div className={wrap}>
            <h2 className={h2}>Find out where your players leave</h2>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed opacity-85 text-pretty">
              Send us your game. Within 24 hours you get a free Revenue Leak
              Report: where players quit, where ads and in-app purchases are
              missing, and a fixed price to fix it.
            </p>
            <Button href={leakReviewHref} variant="gold-bright" arrow event="case_study_leak_report_cta">
              Get my free Revenue Leak Report
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={articleSchema({ ...scaryNeighbor, headline: scaryNeighbor.title })} />
    </>
  );
}
