"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#game", label: "Game", id: "game" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function PuzzleNavLinks() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="hidden items-center gap-8 md:flex">
      {navLinks.map((link) => {
        const isActive = activeId === link.id;

        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`group relative py-1 text-sm font-medium ${
              isActive ? "text-text" : "text-text-muted hover:text-text"
            }`}
          >
            {link.label}
            <span
              className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-[right] duration-200 ${
                isActive ? "right-0" : "right-full group-hover:right-0"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
