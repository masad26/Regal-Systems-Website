"use client";

import { useState } from "react";

/**
 * Click-to-load YouTube embed: shows a local poster image and only loads the
 * YouTube player (from the privacy-enhanced youtube-nocookie.com domain) after
 * the visitor presses play, so it costs nothing on page load.
 */
export function YouTubeLite({
  id,
  title,
  poster,
  event,
}: {
  id: string;
  title: string;
  poster: string;
  event?: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="aspect-video h-auto w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      data-event={event}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static poster, no resizing needed */}
      <img
        src={poster}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-end justify-start bg-black/0 p-3 transition-colors group-hover:bg-black/15 sm:p-5"
      >
        {/* Bottom-left so it doesn't cover the thumbnail's headline text. */}
        <span className="flex items-center gap-2 rounded-full bg-gold py-2 pr-4 pl-3 font-semibold text-gold-ink shadow-lg transition-transform group-hover:scale-105 sm:py-2.5 sm:pr-5 sm:pl-4">
          <svg viewBox="0 0 24 24" className="size-5 sm:size-6" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          <span className="text-sm sm:text-base">Watch (1:31)</span>
        </span>
      </span>
    </button>
  );
}
