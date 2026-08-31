import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#game", label: "Game" },
  { href: "#contact", label: "Contact" },
];

export function PuzzleHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-7 py-3">
        <Link href="/" aria-label="Regal Systems home" className="shrink-0">
          <Image
            src="/brand/logo-navy.png"
            alt="Regal Systems"
            width={320}
            height={173}
            className="h-14 w-auto dark:hidden sm:h-16"
            priority
          />
          <Image
            src="/brand/logo-white.png"
            alt="Regal Systems"
            width={320}
            height={173}
            className="hidden h-14 w-auto dark:block sm:h-16"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-muted hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button href="#contact" arrow>
          Get in touch
        </Button>
      </div>
    </header>
  );
}
