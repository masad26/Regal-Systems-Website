import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo/constants";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/analytics/cookie-consent";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Regal Systems: Coding Your Ideas",
    template: "%s | Regal Systems",
  },
  description:
    "Regal Systems builds for two kinds of ambition: indie game studios shipping the next great game, and founders shipping the next great product.",
  // Link preview for every page that doesn't set its own (the Scary Neighbor
  // case study does). Rendered from the homepage hero design at 1200x630 and
  // saved as a JPG (~210 KB) so WhatsApp and LinkedIn load it reliably.
  openGraph: {
    type: "website",
    siteName: "Regal Systems",
    locale: "en_US",
    images: [
      {
        url: "/og/default.jpg",
        width: 1200,
        height: 630,
        alt: "Regal Systems, Unity game development studio: your game is stuck or nearly done, we ship it and get it earning.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/default.jpg"],
  },
  // Google Search Console ownership (URL-prefix property
  // https://www.regalsystemstech.com/, added 2026-12-16). Keep this tag:
  // removing it un-verifies the property.
  verification: {
    google: "ce8nl7-GillAcrNxgLW0bGFltpHJzP6LtWaVMx7nU8g",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-display bg-bg text-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gold-ink focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
        >
          Skip to main content
        </a>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
