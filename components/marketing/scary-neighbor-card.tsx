import Image from "next/image";
import Link from "next/link";
import { SCARY_NEIGHBOR_HREF, SCARY_NEIGHBOR_MEDIA, scaryNeighbor } from "@/content/scary-neighbor";

/** Full-width card for the case studies index. */
export function ScaryNeighborCard() {
  return (
    <article className="mb-5 grid overflow-hidden rounded-md border border-border bg-surface md:grid-cols-2">
      <div className="relative aspect-video md:aspect-auto md:min-h-80">
        <Image
          src={`${SCARY_NEIGHBOR_MEDIA}/s2.jpg`}
          alt="Scary Neighbor: the neighbor shouting at the player"
          fill
          sizes="(min-width: 768px) 560px, 100vw"
          className="object-cover"
          priority
        />
      </div>
      <div className="flex flex-col p-7 sm:p-9">
        <span className="mb-4 inline-block w-fit rounded-full bg-brand px-2.5 py-1 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-brand-ink uppercase">
          Day one fix list
        </span>
        <h2 className="mb-4 text-2xl font-bold tracking-tight text-balance">{scaryNeighbor.title}</h2>
        <p className="mb-6 leading-relaxed text-text-muted text-pretty">{scaryNeighbor.description}</p>
        <Link
          href={SCARY_NEIGHBOR_HREF}
          className="group mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand dark:text-gold"
        >
          Read the case study
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  );
}
