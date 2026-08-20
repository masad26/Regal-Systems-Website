import { SITE_NAME, SITE_URL } from "./constants";

export function serviceSchema(service: {
  name: string;
  serviceType: string;
  description: string;
}) {
  return {
    "@type": "Service",
    serviceType: service.serviceType,
    name: service.name,
    description: service.description,
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    areaServed: "Worldwide",
  };
}
