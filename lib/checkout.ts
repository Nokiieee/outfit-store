import "server-only";
import { findProduct, type Product } from "./products";
import { stripe } from "./stripe";

/** One line of a paid order, as Stripe recorded it. */
export type OrderLine = {
  /** The product's slug and size, as in the cart. */
  slug: string;
  size: string;
  /** From lib/products.ts, for the photo and link. Null if the product
   *  has since been removed from the shop. */
  product: Product | null;
  name: string;
  quantity: number;
  /** What was paid for this line, in cents. */
  amount: number;
};

export type PaidOrder = {
  /** A short order number to show: the end of Stripe's session id. */
  reference: string;
  email: string | null;
  /** What was paid in all, in cents. */
  total: number;
  lines: OrderLine[];
};

/**
 * Asks Stripe about a checkout ("session") and returns it as an order, but
 * only if it was really paid and it belongs to this shopper. Anything else
 * (a made-up id, someone else's order, a payment that didn't go through)
 * returns null. The address bar can't be trusted: Stripe can.
 */
export async function getPaidOrder(
  sessionId: string,
  userId: string,
): Promise<PaidOrder | null> {
  // Stripe's checkout ids start with cs_. Skip the trip for anything else.
  if (!sessionId.startsWith("cs_")) return null;

  let session;
  let items;
  try {
    session = await stripe().checkout.sessions.retrieve(sessionId);

    // Set when the checkout was started (app/(store)/checkout/actions.ts).
    if (session.client_reference_id !== userId) return null;
    if (session.status !== "complete" || session.payment_status !== "paid") {
      return null;
    }

    // A checkout holds at most 100 lines, so this gets them all.
    items = await stripe().checkout.sessions.listLineItems(sessionId, {
      limit: 100,
    });
  } catch (error) {
    console.error("Looking up the checkout failed:", error);
    return null;
  }

  const lines: OrderLine[] = items.data.map((item) => {
    // Each line was labelled with its product and size when checkout began.
    const slug = item.metadata?.slug ?? "";
    return {
      slug,
      size: item.metadata?.size ?? "",
      product: findProduct(slug) ?? null,
      name: item.description ?? "Item",
      quantity: item.quantity ?? 1,
      amount: item.amount_total,
    };
  });

  return {
    reference: session.id.slice(-8).toUpperCase(),
    email: session.customer_details?.email ?? session.customer_email,
    total: session.amount_total ?? 0,
    lines,
  };
}
