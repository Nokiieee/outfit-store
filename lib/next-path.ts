/**
 * Where to go after signing in: the `next` value from the address, as in
 * /sign-in?next=/shop. Only a path on this site is allowed. Anything
 * else (missing, a full web address, or "//other-site.com", which browsers
 * read as another site) falls back, so a link can't send someone off to
 * a different site after they sign in.
 */
export function safeNextPath(value: unknown, fallback = "/"): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return fallback;
  }
  return value;
}

/** The sign-in page's address, with where to come back to afterwards. */
export function signInPath(next: string): string {
  return next === "/" ? "/sign-in" : `/sign-in?next=${encodeURIComponent(next)}`;
}
