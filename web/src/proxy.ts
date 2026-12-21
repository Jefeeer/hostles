import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

// The site's old Vercel addresses: send them to the real domain so Google indexes one site, not three.
const OLD_HOSTS = new Set(["hostles.vercel.app", "lestereventshost.vercel.app"]);

export async function proxy(request: NextRequest) {
  if (OLD_HOSTS.has(request.headers.get("host") ?? "")) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://hostlester.com");
    return NextResponse.redirect(url, 308);
  }
  return updateSession(request);
}

export const config = {
  // Skip static assets, icons and the PWA manifest.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|pwa-icon|manifest.webmanifest|brand/|.*\\.(?:png|jpg|jpeg|svg|webp|woff2)$).*)"],
};
