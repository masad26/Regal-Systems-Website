import { SITE_NAME, SITE_URL } from "./constants";

export function courseSchema(course: {
  name: string;
  description: string;
  location: string;
  price: string;
  priceCurrency: string;
}) {
  return {
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: { "@type": "Place", name: course.location },
    },
    offers: {
      "@type": "Offer",
      price: course.price,
      priceCurrency: course.priceCurrency,
    },
  };
}
