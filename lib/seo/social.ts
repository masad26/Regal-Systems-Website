import type { Metadata } from "next";
import { SITE_NAME } from "./constants";

// Page-specific link-preview image. Next replaces the root layout's
// openGraph object rather than merging it, so this re-sends the shared
// fields (type, siteName, locale) along with the page's own image.
// Images are 1200x630 JPGs in public/og/, rendered from a temporary page in
// the site's own styles and screenshotted with headless Chrome.
export function socialImageMetadata({
  path,
  title,
  description,
  image,
  alt,
}: {
  path: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
