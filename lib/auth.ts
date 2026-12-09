import "server-only";
import { io } from "next/cache";
import { cache } from "react";
import { createClient } from "./supabase/server";

export type User = {
  id: string;
  email: string;
  /** The name given at sign-up. Null for accounts made before the name
   *  box existed. */
  name: string | null;
};

/**
 * The signed-in shopper, or null when nobody is signed in. Every page,
 * layout and server action that needs to know asks here.
 *
 * `getClaims()` checks that the sign-in cookie was really issued by our
 * Supabase project, so it can't be faked. (Never use `getSession()` on the
 * server: it trusts the cookie without checking.)
 * `cache` means it runs once per request, however many places ask.
 */
export const getUser = cache(async (): Promise<User | null> => {
  // Checking a sign-in compares its expiry time with the current time
  // (Supabase reads Date.now() inside). Next.js prepares pages ahead of
  // time where it can, and the current time would be wrong by the time
  // anyone sees the page. `io()` tells Next.js to stop here while
  // preparing, so this part only runs for a real visit.
  await io();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) return null;
  // The sign-in carries the account's user_metadata, where sign-up saved
  // the name, so this needs no extra trip to Supabase.
  const name = claims.user_metadata?.full_name;
  return {
    id: claims.sub,
    email: claims.email ?? "",
    name: typeof name === "string" && name ? name : null,
  };
});
