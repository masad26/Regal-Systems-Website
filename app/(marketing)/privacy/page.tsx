import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { CookieSettingsLink } from "@/components/analytics/cookie-settings-link";

// Keep this page in step with what the site actually does: the forms
// (lib/email/resend.ts), analytics and consent (config/analytics.ts,
// lib/analytics/), and hosting. Update LAST_UPDATED when it changes.
const LAST_UPDATED = "7 December 2026";
const CONTACT_EMAIL = "contact@regalsystemstech.com";

export function generateMetadata(): Metadata {
  return {
    title: "Privacy Policy",
    description:
      "What Regal Systems collects when you visit regalsystemstech.com or send us an enquiry, why, who processes it, and how to ask us to delete it.",
    alternates: { canonical: "/privacy" },
  };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-2xl font-bold tracking-tight">{title}</h2>
      <div className="flex flex-col gap-4 leading-relaxed text-text-muted">{children}</div>
    </section>
  );
}

const storage = [
  {
    name: "rs_cr",
    type: "Cookie",
    purpose:
      "Remembers whether your region requires us to ask before using analytics. Holds only 1 or 0.",
    kept: "1 day",
    needsConsent: "No (needed to show the right choice)",
  },
  {
    name: "rs_consent",
    type: "Browser storage",
    purpose: "Remembers whether you accepted or declined analytics and ad measurement.",
    kept: "Until you clear it or change your choice",
    needsConsent: "No (records your choice)",
  },
  {
    name: "ph_* and __ph_opt_in_out_*",
    type: "Cookie and browser storage",
    purpose:
      "PostHog analytics: a random visitor ID and session ID so visits can be counted and recordings grouped, plus your opt-in or opt-out status.",
    kept: "Up to 1 year",
    needsConsent: "Yes, where the law requires it",
  },
  {
    name: "rs_first_touch",
    type: "Browser storage",
    purpose:
      "The first page you landed on, the site that sent you, and the date, so an enquiry can tell us how you found us.",
    kept: "Until you clear it",
    needsConsent: "Yes, where the law requires it",
  },
  {
    name: "_gcl_*",
    type: "Cookie and browser storage",
    purpose:
      "Google Ads: remembers that you arrived from one of our ads, so we can tell which ads lead to Day One Fix List requests. Set only on our Day One Fix List page.",
    kept: "Up to 90 days",
    needsConsent: "Yes, where the law requires it",
  },
];

export default function PrivacyPage() {
  const link = "font-semibold text-brand underline underline-offset-4 dark:text-gold";

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border py-20">
          <div className="mx-auto max-w-2xl px-7 text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-brand-ink uppercase">
              Privacy
            </span>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="text-text-muted text-pretty">
              What we collect when you visit regalsystemstech.com or send us an
              enquiry, why, and what you can ask us to do with it.
            </p>
            <p className="mt-4 font-mono text-xs text-text-faint">Last updated {LAST_UPDATED}</p>
          </div>
        </section>

        <div className="mx-auto max-w-2xl px-7 py-16">
          <Section title="Who we are">
            <p>
              This site is run by Regal Systems, a software and game development
              studio. When this policy says &ldquo;we&rdquo; or &ldquo;us&rdquo;,
              it means Regal Systems. For anything about your data, email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </Section>

          <Section title="What you send us through our forms">
            <p>
              When you fill in one of our forms (contact, cost estimator, Day One
              Fix List or project requests, course applications), we receive what you
              type: usually your name, email address, company or studio name,
              and details about your project. Some forms also ask for a link to
              your game, retention figures, your platform and country, or a
              phone number.
            </p>
            <p>
              Day One Fix List request emails also include how you found us (the first
              page you landed on, the site that sent you, and when) and, if you
              allowed analytics, a link to the recording of your visit.
            </p>
            <p>
              We use this only to reply to you, assess whether we can help,
              prepare quotes, and carry out work you ask for. We don&rsquo;t add
              you to a mailing list and we don&rsquo;t sell your information.
            </p>
          </Section>

          <Section title="Analytics, session recordings and ad measurement">
            <p>
              We use PostHog to understand how visitors use the site, so we can
              improve it. It records the pages you view, the buttons and links
              you click, how far you scroll, your browser and device type, the
              site that referred you, and your approximate location (worked out
              from your IP address). It can also record a replay of your visit:
              how the page moved and what you clicked. Anything you type into a
              form field is hidden in recordings.
            </p>
            <p>
              If you submit an enquiry, we link that visit to the email address
              you gave us, so we can see what you looked at before getting in
              touch.
            </p>
            <p>
              Our Day One Fix List page also uses Google Ads conversion tracking.
              If you arrive from one of our ads and send a request, Google is
              told that the request happened, along with the ad click, your IP
              address and your browser details. We don&rsquo;t send Google
              anything you type into the form, and we don&rsquo;t use it to
              show you ads later.
            </p>
            <p>
              <strong className="text-text">
                Visitors from the EU, EEA, UK and Switzerland:
              </strong>{" "}
              none of this runs unless you click Accept on our cookie banner.
              Everyone else can turn analytics off at any time.{" "}
              <CookieSettingsLink className={link} label="Change your cookie settings" />
              .
            </p>
          </Section>

          <Section title="Cookies and browser storage">
            <p>These are the only cookies and browser storage items this site sets:</p>
            <div className="overflow-x-auto rounded-md border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-sunken text-text">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Name</th>
                    <th scope="col" className="px-4 py-3 font-semibold">What it&rsquo;s for</th>
                    <th scope="col" className="px-4 py-3 font-semibold">How long</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Needs consent</th>
                  </tr>
                </thead>
                <tbody>
                  {storage.map((row) => (
                    <tr key={row.name} className="border-t border-border align-top">
                      <td className="px-4 py-3 font-mono text-xs text-text">
                        {row.name}
                        <span className="mt-1 block font-display text-text-faint">{row.type}</span>
                      </td>
                      <td className="px-4 py-3">{row.purpose}</td>
                      <td className="px-4 py-3">{row.kept}</td>
                      <td className="px-4 py-3">{row.needsConsent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The site also plays our sample video through YouTube&rsquo;s
              privacy-enhanced mode, which loads only when you press play.
            </p>
          </Section>

          <Section title="Who else handles your data">
            <p>We use a small number of services to run the site:</p>
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong className="text-text">Vercel</strong> hosts the site and
                handles every request to it.
              </li>
              <li>
                <strong className="text-text">Resend</strong> delivers form
                submissions to our inbox by email.
              </li>
              <li>
                <strong className="text-text">PostHog</strong> stores analytics
                and session recordings, on servers in the United States.
              </li>
              <li>
                <strong className="text-text">Google Ads</strong> measures which
                of our ads lead to Day One Fix List requests.
              </li>
              <li>
                <strong className="text-text">Calendly</strong> handles call
                bookings. It receives the details you enter when you book.
              </li>
            </ul>
            <p>
              Each of these handles data under its own privacy and security
              terms. Some of them store data outside your country,
              including in the United States.
            </p>
          </Section>

          <Section title="Why we’re allowed to use it">
            <p>
              For enquiries, we use your details because you asked us to reply
              or to take steps toward working together. For analytics and ad
              measurement, we rely
              on your consent where the law requires it, and otherwise on our
              legitimate interest in understanding and improving our own site.
            </p>
          </Section>

          <Section title="How long we keep it">
            <p>
              We keep enquiry emails for as long as we need them to talk with
              you, deliver any work, and keep normal business records. Analytics
              data and recordings are kept by PostHog for a limited period
              under our account&rsquo;s retention settings, then deleted.
            </p>
          </Section>

          <Section title="Your choices and rights">
            <p>
              You can ask us to show you what we hold about you, correct it,
              delete it, or stop using it. Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                {CONTACT_EMAIL}
              </a>{" "}
              and we&rsquo;ll respond within 30 days. You can withdraw consent to
              analytics and ad measurement at any time using the &ldquo;Cookie settings&rdquo; link
              at the bottom of every page, or by clearing this site&rsquo;s
              cookies in your browser. If you&rsquo;re in the EU, EEA, UK or
              Switzerland, you can also complain to your local data protection
              authority.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If we change what we collect or how we use it, we&rsquo;ll update
              this page and the date at the top.
            </p>
          </Section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
