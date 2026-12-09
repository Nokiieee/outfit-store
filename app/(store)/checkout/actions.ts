"use server";

// Checkout: the cart's "Checkout" button sends its form here. This asks
// Stripe for a payment page with the cart's items, then sends the shopper
// there. Stripe sends them back to /checkout/complete after paying, or to
// the cart if they go back.

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { getCart } from "@/lib/cart";
import { sizeLabel } from "@/lib/products";
import { stripe } from "@/lib/stripe";

/** What the Checkout button shows if starting the payment fails. */
export type CheckoutState = { error: string | null };

// The button's useActionState passes the last result in, but nothing
// here needs it: the cart is read fresh each time.
export async function startCheckout(): Promise<CheckoutState> {
  // Anyone can call an action directly, so check everything again.
  const user = await getUser();
  if (!user) redirect("/sign-in");

  const cart = await getCart();
  if (!cart || cart.error) {
    return { error: cart?.error ?? "Your cart couldn't be loaded. Please try again." };
  }
  if (cart.lines.length === 0) return { error: "Your cart is empty." };

  // Where Stripe sends the shopper back to: this same site. Next.js has
  // already checked that this matches the site the request came to.
  const origin = (await headers()).get("origin");
  if (!origin) return { error: "Checkout couldn't start. Please try again." };

  let paymentPage: string | null;
  try {
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      // Prices come from lib/products.ts (through getCart), never from the
      // browser. Stripe counts in cents, like the product list.
      line_items: cart.lines.map((line) => ({
        quantity: line.quantity,
        price_data: {
          currency: "usd",
          unit_amount: line.product.price,
          product_data: {
            name: line.product.name,
            description: `${line.product.color} · ${sizeLabel(line.size)}`,
          },
        },
        // Labels so the confirmation page knows which product and size
        // each line was.
        metadata: { slug: line.product.slug, size: line.size },
      })),
      // Whose checkout this is, checked again on the way back.
      client_reference_id: user.id,
      customer_email: user.email || undefined,
      // {CHECKOUT_SESSION_ID} is filled in by Stripe.
      success_url: `${origin}/checkout/complete?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });
    paymentPage = session.url;
  } catch (error) {
    console.error("Starting checkout failed:", error);
    return { error: "Checkout couldn't start. Please try again." };
  }
  if (!paymentPage) return { error: "Checkout couldn't start. Please try again." };

  // Outside the try: redirect() works by throwing. Stripe's page is
  // another website, so the browser simply goes there.
  redirect(paymentPage);
}
