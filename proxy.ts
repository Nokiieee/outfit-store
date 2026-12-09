import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/env";

/**
 * Runs before every page request. A Supabase sign-in is a short-lived
 * ticket saved in cookies. When it's about to expire, this swaps it for a
 * fresh one and saves that on both sides: on the request, so the page
 * about to render sees it, and on the response, so the browser keeps it.
 * Pages can't save cookies themselves, which is why this happens here.
 *
 * It doesn't decide who may see what. Pages and server actions check
 * that themselves.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl(), supabaseKey(), {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
        // "Don't cache this": a response carrying one visitor's sign-in
        // must never be stored and handed to someone else.
        for (const [key, value] of Object.entries(headers)) {
          response.headers.set(key, value);
        }
      },
    },
  });

  // Checks the sign-in and refreshes it if needed. With no sign-in cookie
  // it returns right away, without asking Supabase.
  await supabase.auth.getClaims();

  return response;
}

export const config = {
  // Every page, but not Next.js's own files or images: those never need
  // a sign-in.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
