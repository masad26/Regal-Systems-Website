import { CookieSettingsLink } from "@/components/analytics/cookie-settings-link";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/content/puzzle";

const socialLinks = [
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
  { label: "Upwork", href: SOCIAL_LINKS.upwork },
  { label: "Freelancer", href: SOCIAL_LINKS.freelancer },
];

export function PuzzleFooter() {
  return (
    <footer className="bg-[#0c0f1e] py-16 text-[#c6cae0]">
      <div className="mx-auto max-w-6xl px-7">
        <div className="mb-12 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Image
              src="/brand/logo-white.png"
              alt="Regal Systems"
              width={320}
              height={173}
              className="mb-5 h-14 w-auto"
            />
            <p className="max-w-80 text-sm leading-relaxed text-[#8489a8]">
              Coding your ideas: a co-development partner for mobile puzzle
              titles, from first mechanic to store submission.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 font-mono text-sm">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-[#232849] px-4 py-2 text-[#c6cae0] hover:border-[#dcb56c] hover:text-[#dcb56c]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#232849] pt-6 text-xs text-[#8288a8]">
          <span>
            © {new Date().getFullYear()} Regal Systems. Coding your ideas.
          </span>
          <span className="flex flex-wrap gap-3 font-mono">
            <a
              href="mailto:contact@regalsystemstech.com"
              className="hover:text-[#dcb56c]"
            >
              contact@regalsystemstech.com
            </a>
            <span>regalsystemstech.com</span>
            <a href="/privacy" className="hover:text-[#dcb56c]">
              Privacy policy
            </a>
            <CookieSettingsLink className="hover:text-[#dcb56c]" />
          </span>
        </div>
      </div>
    </footer>
  );
}
