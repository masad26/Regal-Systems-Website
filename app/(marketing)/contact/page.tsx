import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ContactForm } from "@/components/marketing/contact-form";

export function generateMetadata(): Metadata {
  return {
    title: "Contact",
    description:
      "Get in touch with Regal Systems about a game co-development, full-cycle build, MVP, or product scope sprint. We reply within 24 hours.",
    alternates: { canonical: "/contact" },
  };
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border py-20">
          <div className="mx-auto max-w-2xl px-7 text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-brand-ink uppercase">
              Contact
            </span>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Tell us what you&rsquo;re building
            </h1>
            <p className="text-text-muted text-pretty">
              We reply within 24 hours. You can also reach us directly at{" "}
              <a
                href="mailto:contact@regalsystemstech.com"
                className="font-semibold text-brand dark:text-gold"
              >
                contact@regalsystemstech.com
              </a>
              .
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-xl px-7">
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
