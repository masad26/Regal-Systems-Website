import { SITE_NAME, SITE_URL } from "./constants";

export function organizationSchema() {
  return {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-navy.png`,
    foundingDate: "2018-10",
    description:
      "Regal Systems builds for two kinds of ambition: indie game studios shipping the next great game, and founders shipping the next great product.",
  };
}
