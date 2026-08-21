import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { AiCourseHero } from "@/components/marketing/ai-course-hero";
import { AiCourseRequirements } from "@/components/marketing/ai-course-requirements";
import { AiCourseCurriculum } from "@/components/marketing/ai-course-curriculum";
import { AiCourseBatches } from "@/components/marketing/ai-course-batches";
import { AiCourseForm } from "@/components/marketing/ai-course-form";
import { AiCourseFaq } from "@/components/marketing/ai-course-faq";
import {
  courseFaqs,
  COURSE_PRICE_NUMBER,
  COURSE_PRICE_CURRENCY,
  LOCATION,
} from "@/content/ai-course";
import { JsonLd } from "@/lib/seo/json-ld";
import { organizationSchema } from "@/lib/seo/organization";
import { courseSchema } from "@/lib/seo/course";
import { faqPageSchema } from "@/lib/seo/faq";

const COURSE_DESCRIPTION =
  "A 4-week, practice-based, in-person course covering AI fundamentals, setting up Claude, using Claude Code to build skills and automate work, and building and deploying a real, sellable website. Limited to 20 seats across 4 weekend batches.";

export function generateMetadata(): Metadata {
  return {
    title: "4-Week AI + Claude Code Course",
    description:
      "A hands-on, in-person 4-week course: learn AI basics, set up Claude, use Claude Code to automate work, and build and deploy a real sellable website. PKR 30,000, 20 seats, Sahiwal.",
    alternates: { canonical: "/ai-course" },
  };
}

export default function AiCoursePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <AiCourseHero />
        <AiCourseRequirements />
        <AiCourseCurriculum />
        <AiCourseBatches />

        <section id="apply" className="scroll-mt-20 py-24">
          <div className="mx-auto max-w-xl px-7">
            <div className="mb-10 text-center">
              <p className="mb-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-gold-text uppercase">
                Apply
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                Reserve your seat
              </h2>
            </div>
            <AiCourseForm />
          </div>
        </section>

        <AiCourseFaq />
      </main>
      <SiteFooter />
      <JsonLd
        data={[
          organizationSchema(),
          courseSchema({
            name: "4-Week AI + Claude Code Course",
            description: COURSE_DESCRIPTION,
            location: LOCATION,
            price: COURSE_PRICE_NUMBER,
            priceCurrency: COURSE_PRICE_CURRENCY,
          }),
          faqPageSchema(courseFaqs),
        ]}
      />
    </>
  );
}
