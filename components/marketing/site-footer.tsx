import { CookieSettingsLink } from "@/components/analytics/cookie-settings-link";
import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Game Dev",
    links: [
      { label: "Finish a stuck game", href: "/game-development-outsourcing/finish-unfinished-unity-game" },
      { label: "Make a game earn", href: "/game-development-outsourcing/game-monetization-ads-in-app-purchases" },
      { label: "Publish to the stores", href: "/game-development-outsourcing/publish-game-google-play-app-store" },
      { label: "Build from an idea", href: "/game-development-outsourcing/game-development-from-idea" },
      { label: "Art & Animation", href: "/game-development-outsourcing/game-art-animation-vfx" },
    ],
  },
  {
    title: "Startups",
    links: [
      { label: "MVP Development", href: "/startup-app-development/mvp-development" },
      { label: "Product Scope Sprint", href: "/estimator?offer=first-version" },
      { label: "Dedicated Team & AI", href: "/startup-app-development/dedicated-product-team" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Free project review", href: "/estimator" },
      { label: "Email us", href: "mailto:contact@regalsystemstech.com" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-[#0c0f1e] py-16 text-[#c6cae0]">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mb-12 grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Image
              src="/brand/logo-white.png"
              alt="Regal Systems"
              width={320}
              height={173}
              className="mb-5 h-14 w-auto"
            />
            <p className="max-w-64 text-sm leading-relaxed text-[#8489a8]">
              Coding your ideas: outsourced game development for indie
              studios, and product development for founders, with a fixed
              quote before any work starts.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 font-mono text-xs tracking-[0.08em] text-[#8288a8] uppercase">
                {col.title}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-[#c6cae0] hover:text-[#dcb56c]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#232849] pt-6 text-xs text-[#8288a8]">
          <span>© {new Date().getFullYear()} Regal Systems. Coding your ideas.</span>
          <span className="flex flex-wrap gap-3 font-mono">
            <a href="mailto:contact@regalsystemstech.com" className="hover:text-[#dcb56c]">
              contact@regalsystemstech.com
            </a>
            <span>regalsystemstech.com</span>
            <Link href="/privacy" className="hover:text-[#dcb56c]">
              Privacy policy
            </Link>
            <CookieSettingsLink className="hover:text-[#dcb56c]" />
          </span>
        </div>
      </div>
    </footer>
  );
}
