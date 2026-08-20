import { SITE_NAME, SITE_URL } from "./constants";

export function webApplicationSchema() {
  return {
    "@type": "WebApplication",
    name: `${SITE_NAME} Project Estimator`,
    url: `${SITE_URL}/estimator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}
