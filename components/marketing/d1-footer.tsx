import { CookieSettingsLink } from "@/components/analytics/cookie-settings-link";
import Image from "next/image";
import { d1Offer } from "@/config/d1-offer";

export function D1Footer() {
  return (
    <footer className="bg-[#0c0f1e] py-12 text-[#c6cae0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <Image
          src="/brand/logo-white.png"
          alt="Regal Systems"
          width={320}
          height={173}
          className="h-12 w-auto self-start sm:self-auto"
        />
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <p>
            Muhammad Asad Ali, CEO, Regal Systems ·{" "}
            <a href="https://www.regalsystemstech.com" className="hover:text-[#dcb56c]">
              regalsystemstech.com
            </a>
          </p>
          <p className="font-mono text-xs text-[#8288a8]">
            <a href={`mailto:${d1Offer.contactEmail}`} className="hover:text-[#dcb56c]">
              {d1Offer.contactEmail}
            </a>
            <span className="mx-2">·</span>© {new Date().getFullYear()} Regal Systems
            <span className="mx-2">·</span>
            <a href="/privacy" className="hover:text-[#dcb56c]">
              Privacy policy
            </a>
            <span className="mx-2">·</span>
            <CookieSettingsLink className="hover:text-[#dcb56c]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
