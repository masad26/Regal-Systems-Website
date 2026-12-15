import { problemOfferRoute } from "@/lib/problem-offer-route";

// One offer page per homepage problem in this lane. Data: content/problem-offers.ts.
const route = problemOfferRoute("startup");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
