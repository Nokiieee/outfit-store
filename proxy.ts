import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { safeNextPath, signInPath } from "@/lib/next-path";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/env";

type CookieToSet = {
  name: string;
  value: string;
  options: Parameters<NextResponse["cookies"]["set"]>[2];
};

/**
 * Runs before every page request. It does two jobs:
 *
 * 1. Keeps sign-ins fresh. A Supabase sign-in is a short-lived ticket
 *    saved in cookies. When it's about to expire, this swaps it for a new
 *    one and saves that on both sides: on the request, so the page about
 *    to render sees it, and on the response, so the browser keeps it.
 *    Pages can't save cookies themselves, which is why this happens here.
 * 2. Sends people to the right page early: signed-out visitors opening
 *    the cart go to sign in (and back to the cart after), and signed-in
 *    visitors opening the sign-in or sign-up page go on to where they
 *    were headed (or the home page).
 *
 * It's a shortcut, not the lock: the cart page and every cart action
 * check the sign-in again themselves.
 */
export async function proxy(request: NextRequest) {
  let cookiesToSave: CookieToSet[] = [];
  let noCacheHeaders: Record<string, string> = {};

  const supabase = createServerClient(supabaseUrl(), supabaseKey(), {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        cookiesToSave = cookiesToSet;
        noCacheHeaders = headers;
      },
    },
  });

  // Checks the sign-in and refreshes it if needed. With no sign-in cookie
  // it returns right away, without asking Supabase.
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);

  const response = redirectFor(request, signedIn) ?? NextResponse.next({ request });

  for (const { name, value, options } of cookiesToSave) {
    response.cookies.set(name, value, options);
  }
  // "Don't cache this": a response carrying one visitor's sign-in must
  // never be stored and handed to someone else.
  for (const [key, value] of Object.entries(noCacheHeaders)) {
    response.headers.set(key, value);
  }
  return response;
}

function redirectFor(request: NextRequest, signedIn: boolean) {
  // Only plain page visits. Form posts (like signing in) go through.
  if (request.method !== "GET") return null;

  const { pathname, search, searchParams } = request.nextUrl;

  if (!signedIn && pathname === "/cart") {
    return NextResponse.redirect(
      new URL(signInPath(pathname + search), request.url),
    );
  }

  if (signedIn && (pathname === "/sign-in" || pathname === "/sign-up")) {
    const next = safeNextPath(searchParams.get("next"), "/");
    return NextResponse.redirect(new URL(next, request.url));
  }

  return null;
}

export const config = {
  // Every page, but not Next.js's own files or images: those never need
  // a sign-in.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
