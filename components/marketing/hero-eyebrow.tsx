"use client";

import { useEffect, useState } from "react";

const FULL_TEXT = "> unity game development studio, since 2018";

export function HeroEyebrow() {
  const [text, setText] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const step = reduced ? FULL_TEXT.length : 1;
    let i = 0;
    const interval = setInterval(() => {
      i += step;
      setText(FULL_TEXT.slice(0, i));
      if (i >= FULL_TEXT.length) clearInterval(interval);
    }, 28);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="mb-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-gold-bright uppercase animate-rise [animation-delay:100ms]">
      <span className="font-mono">{text}</span>
      <span className="cursor-blink inline-block h-4 w-[7px] bg-gold-bright" aria-hidden="true" />
    </p>
  );
}
