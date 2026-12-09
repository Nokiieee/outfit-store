import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseKey, supabaseUrl } from "./env";

/**
 * A Supabase connection for server code: pages, layouts and server
 * actions. It reads the visitor's sign-in from their cookies, so Supabase
 * knows who is asking. Make a new one for every request: never share one
 * between visitors.
 *
 * `server-only` makes the build fail if this file is ever imported into
 * code that runs in the browser.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl(), supabaseKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        // Server actions can save cookies, but pages can't. When a page
        // tries, there's nothing to do: proxy.ts already refreshed the
        // sign-in before the page started.
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {}
      },
    },
  });
}
