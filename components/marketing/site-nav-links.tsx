"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/game-development-outsourcing", label: "Game Dev" },
  { href: "/startup-app-development", label: "Startups" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteNavLinks() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-8 md:flex">
      {navLinks.map((link) => {
        const isActive =
          pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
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
          </Link>
        );
      })}
    </nav>
  );
}
