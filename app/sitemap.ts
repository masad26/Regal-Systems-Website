import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/constants";
import { caseStudies } from "@/content/case-studies";
import { SCARY_NEIGHBOR_HREF } from "@/content/scary-neighbor";

const staticRoutes = [
  "",
  "/game-development-outsourcing",
  "/startup-app-development",
  "/case-studies",
  SCARY_NEIGHBOR_HREF,
  "/pricing",
  "/estimator",
  "/contact",
  "/puzzle",
  "/d1-fix",
  "/d1-audit",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
    })),
    ...caseStudies.map((cs) => ({
      url: `${SITE_URL}/case-studies/${cs.slug}`,
      lastModified: now,
    })),
  ];
}
