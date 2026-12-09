import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;

/**
 * The connection to Stripe, made the first time it's needed (not when the
 * app starts, so building the app doesn't need the key).
 *
 * It only accepts a test key. Wearly is a portfolio project that only ever
 * uses Stripe's test mode, so a live key (which could charge real cards)
 * stops the app with a message instead of being used.
 */
export function stripe(): Stripe {
  if (client) return client;

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is missing. Add your Stripe test secret key (it starts with sk_test_) to .env.local, in the project folder next to package.json, then restart npm run dev.",
    );
  }
  // sk_test_ is a test secret key, rk_test_ a test restricted key.
  if (!key.startsWith("sk_test_") && !key.startsWith("rk_test_")) {
    throw new Error(
      "STRIPE_SECRET_KEY must be a test key (it starts with sk_test_). Wearly only uses Stripe's test mode, so live keys are refused.",
    );
  }

  client = new Stripe(key);
  return client;
}
