import type { ReactNode } from "react";

export function D1SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`mb-12 max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-text-muted text-pretty">
          {intro}
        </p>
      )}
    </div>
  );
}
