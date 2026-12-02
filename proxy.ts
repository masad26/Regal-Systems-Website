import { NextResponse, type NextRequest } from "next/server";
import { CONSENT_COUNTRIES, REGION_COOKIE } from "@/config/analytics";

// Tells the browser whether this visitor needs to opt in to analytics (see
// config/analytics.ts). The cookie holds only "1" or "0", no personal data.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country") ?? "";
  const value = CONSENT_COUNTRIES.has(country.toUpperCase()) ? "1" : "0";
  if (request.cookies.get(REGION_COOKIE)?.value !== value) {
    response.cookies.set(REGION_COOKIE, value, {
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
    });
  }
  return response;
}

export const config = {
  // Pages only: skip Next internals, the PostHog proxy, API routes and files.
  matcher: ["/((?!_next/|ingest/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
