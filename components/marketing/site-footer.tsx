import { CookieSettingsLink } from "@/components/analytics/cookie-settings-link";
import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    title: "Game Dev",
    links: [
      { label: "Co-Development", href: "/pricing#co-development" },
      { label: "Full-Cycle Development", href: "/pricing#full-cycle" },
      { label: "Art & Animation", href: "/pricing#art-animation-vfx" },
      { label: "Porting & QA", href: "/pricing#porting" },
    ],
  },
  {
    title: "Startups",
    links: [
      { label: "MVP Development", href: "/pricing#mvp-development" },
      { label: "Product Scope Sprint", href: "/pricing#product-scope-sprint" },
      { label: "Dedicated Team", href: "/pricing#dedicated-product-team" },
      { label: "AI Integration", href: "/pricing#ai-feature-integration" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Pricing", href: "/pricing" },
      { label: "Estimator", href: "/estimator" },
      { label: "Contact", href: "/contact" },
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
              studios, and product development for founders, both priced
              upfront.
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
