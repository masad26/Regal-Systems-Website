import { SCARY_NEIGHBOR_MEDIA } from "@/content/scary-neighbor";

/** Before/after recording. Nothing but the poster loads until play is pressed. */
export function ScaryNeighborVideo({ captionClassName = "text-text-muted" }: { captionClassName?: string }) {
  return (
    <figure className="mx-auto w-full max-w-[420px]">
      <video
        className="aspect-[4/5] w-full rounded-md bg-black"
        src={`${SCARY_NEIGHBOR_MEDIA}/before-after.mp4`}
        poster={`${SCARY_NEIGHBOR_MEDIA}/poster.jpg`}
        controls
        muted
        loop
        playsInline
        preload="none"
        aria-label="Both builds from the same moment: the old one moves through menus and offers while the new one keeps playing"
      />
      <figcaption className={`mt-3 text-sm leading-relaxed ${captionClassName}`}>
        Both builds, starting right after the player finds the first clue. Both
        play at 1.5x with no cuts.
      </figcaption>
    </figure>
  );
}
