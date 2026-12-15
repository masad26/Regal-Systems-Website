import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiteNavLinks } from "@/components/marketing/site-nav-links";
import { bookCallHref } from "@/config/contact";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-7">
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

        <SiteNavLinks />

        <div className="flex items-center gap-4 max-md:ml-auto">
          <Button href={bookCallHref} variant="ghost" event="header_call_click" className="max-sm:hidden md:max-lg:hidden">
            Book a call
          </Button>
          <Button href="/estimator" arrow className="max-sm:px-4">
            <span className="sm:hidden">Free review</span>
            <span className="max-sm:hidden">Free project review</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
