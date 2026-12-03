import type { NextConfig } from "next";
import path from "path";
import { googleAdsConfigured } from "./config/analytics";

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
  // sample audit video on /d1-fix.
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
