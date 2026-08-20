import { SITE_NAME, SITE_URL } from "./constants";

export function articleSchema(article: {
  headline: string;
  description: string;
  slug: string;
}) {
  return {
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    url: `${SITE_URL}/case-studies/${article.slug}`,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo-navy.png`,
    },
  };
}
