// Interim testimonial data for the homepage. Fields follow the planned Payload
// Testimonials collection (quote, name, title, company, lane, logo) plus a few
// display extras, so the swap to a local-API fetch is mechanical.
//
// Quotes are copied word for word from the client reviews in
// content/case-studies.ts (trimmed only at sentence or clause ends).
// Names, titles, companies and photos were checked on each person's LinkedIn
// profile on 2026-12-15. Photos live in public/testimonials/.
//
// Permission: the owner confirmed on 2026-12-15 that all three clients agreed to
// appear here with their name, title, company and photo. That covers this
// testimonials section only; case studies stay unnamed (see content/case-studies.ts).

export type Testimonial = {
  slug: string;
  lane: "game" | "startup";
  quote: string;
  /** The specific part of the quote to highlight. Must appear in `quote` exactly. */
  highlight: string;
  /** One-line, factual result shown above the quote. */
  result: string;
  name: string;
  title: string;
  company?: string;
  /** Extra line under the name, e.g. what the work was. */
  context: string;
  photo: string;
  caseStudySlug?: string;
};

export const testimonials: Testimonial[] = [
  {
    slug: "tim-thornton",
    lane: "game",
    quote:
      "Regal Systems helped me build a high quality mobile game in under 2 weeks. Additionally, they went out of their way to help with all the admin work of submitting the product and resolving issues.",
    highlight: "build a high quality mobile game in under 2 weeks",
    result: "Built and submitted in under 2 weeks",
    name: "Tim Thornton",
    title: "Product & Marketing Executive",
    context: "Client for the Dropper and Fruit Merge games",
    photo: "/testimonials/tim-thornton.jpg",
  },
  {
    slug: "kanso-ogbolu",
    lane: "game",
    quote:
      "They leveraged their expertise to seamlessly guide me through the entire App Store and Google Play launch process, thoroughly eliminating bugs and ensuring the game was fully optimized for peak performance.",
    highlight: "the entire App Store and Google Play launch process",
    result: "Launched on both stores in 2 weeks",
    name: "Kanso Ogbolu",
    title: "Animation Director",
    company: "OBK Studios",
    context: "Publisher of Going Nowhere Fast",
    photo: "/testimonials/kanso-ogbolu.jpg",
  },
  {
    slug: "brian-dote",
    lane: "game",
    quote:
      "We have worked together on various Unity games for iOS and Android. … Easy to work with, great communication skills, ability to hop on Zoom calls to diagnose issues and troubleshoot.",
    highlight: "hop on Zoom calls to diagnose issues and troubleshoot",
    result: "Several Unity games, ongoing",
    name: "Brian Dote",
    title: "Founder & Lead Developer",
    company: "Tapiki, LLC",
    context: "Former Apple engineering manager",
    photo: "/testimonials/brian-dote.jpg",
  },
];
