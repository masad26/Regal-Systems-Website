import type { NextConfig } from "next";
import path from "path";
import { googleAdsConfigured } from "./config/analytics";
import { retiredCaseStudySlugs } from "./content/case-studies";

const isDev = process.env.NODE_ENV !== "production";

// Hosts the Google Ads conversion tag needs (config/analytics.ts).
const googleAds = googleAdsConfigured
  ? " https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com https://www.google.com https://google.com"
  : "";

// 'unsafe-inline' on script/style is required: JSON-LD is rendered as an
// inline <script> (lib/seo/json-ld.tsx) and a few hero/CTA sections use
// inline style="" for decorative gradients. Dev additionally needs
// 'unsafe-eval' and ws(s): for Turbopack's HMR client.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${googleAds}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data:${googleAds}`,
  "font-src 'self' data:",
  // YouTube embeds (click-to-load, privacy-enhanced domain only), e.g. the
  // client-approved demo video in the homepage case studies.
  `frame-src https://www.youtube-nocookie.com${googleAdsConfigured ? " https://www.googletagmanager.com" : ""}`,
  `connect-src 'self'${isDev ? " ws: wss:" : ""}${googleAds}`,
  // PostHog session replay compresses recordings in a blob: web worker.
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  // PostHog reverse proxy (see config/analytics.ts). Its API paths use
  // trailing slashes, which Next would otherwise redirect away.
  skipTrailingSlashRedirect: true,
  // Case studies rebuilt from real contracts on 2026-12-15: old slugs keep working.
  async redirects() {
    return [
      ...Object.entries(retiredCaseStudySlugs).map(([slug, destination]) => ({
        source: `/case-studies/${slug}`,
        destination,
        permanent: true,
      })),
      // The contact page and its form were removed 2026-12-15; the free
      // review form is the one way in now.
      { source: "/contact", destination: "/estimator", permanent: true },
      // Retired 2026-12-16: the D1 fix bundle (/d1-fix) and the $500 Day One
      // Fix List (/d1-audit). Both go to the "Make a game earn" offer, whose
      // free Revenue Leak Report covers where players quit. /ai-course, /puzzle
      // and /pricing were removed the same day and 404 on purpose.
      ...["/d1-fix", "/d1-audit"].map((source) => ({
        source,
        destination: "/game-development-outsourcing/game-monetization-ads-in-app-purchases",
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
