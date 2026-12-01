import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AuditHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-7">
        <Link href="/" aria-label="Regal Systems home" className="shrink-0">
          <Image
            src="/brand/logo-navy.png"
            alt="Regal Systems"
            width={320}
            height={173}
            className="h-11 w-auto dark:hidden sm:h-16"
            priority
          />
          <Image
            src="/brand/logo-white.png"
            alt="Regal Systems"
            width={320}
            height={173}
            className="hidden h-11 w-auto dark:block sm:h-16"
            priority
          />
        </Link>

        <Button href="#fit" arrow event="audit_header_cta" className="px-4 sm:px-5">
          Request your audit
        </Button>
      </div>
    </header>
  );
}
