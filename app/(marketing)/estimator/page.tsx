import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { EstimatorForm } from "@/components/marketing/estimator-form";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { webApplicationSchema } from "@/lib/seo/web-application";
import { HOURLY_RATE, getServiceLine } from "@/content/services";

export function generateMetadata(): Metadata {
  return {
    title: "Free Project Review",
    description:
      "Tell us where your game or product is stuck. Within 24 hours you get a written fix plan and a fixed quote, free. NDA available on request.",
    alternates: { canonical: "/estimator" },
  };
}

type Props = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export default async function EstimatorPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const requestedService = Array.isArray(service) ? service[0] : service;
  const initialService =
    requestedService && getServiceLine(requestedService)
      ? requestedService
      : undefined;

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border py-20">
          <div className="mx-auto max-w-2xl px-7 text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 font-mono text-xs font-semibold tracking-[0.1em] text-gold-ink uppercase">
              Free project review
            </span>
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Tell us where your project is stuck
            </h1>
            <p className="text-text-muted text-pretty">
              Within 24 hours you get a written fix plan and a fixed quote,
              free, with no sales call needed. Ongoing support runs a flat
              ${HOURLY_RATE}/hour.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-xl px-7">
            <EstimatorForm initialService={initialService} />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={[organizationSchema(), webApplicationSchema()]} />
    </>
  );
}
