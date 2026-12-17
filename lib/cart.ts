import "server-only";
import { cache } from "react";
import { getUser } from "./auth";
import { findProduct, kindDetails, type Product } from "./products";
import { createClient } from "./supabase/server";

/** The most of one product in one size a cart can hold. The database
 *  checks the same limit (supabase/cart.sql). */
export const MAX_QUANTITY = 10;

/** One product in one size, with how many. */
export type CartLine = {
  product: Product;
  size: string;
  quantity: number;
  /** price × quantity, in cents. */
  lineTotal: number;
};

export type Cart = {
  lines: CartLine[];
  /** How many items in all: two t-shirts and a cap is 3. */
  count: number;
  /** Everything added up, in cents. */
  subtotal: number;
  /** What went wrong, in plain words, when the cart couldn't be read.
   *  Then it's empty. */
  error: string | null;
};

/**
 * The signed-in shopper's cart, or null when nobody is signed in.
 *
 * The database only stores which product, which size and how many. The
 * name, photo and price come from lib/products.ts, so prices can't be
 * changed from outside. Rows that don't match a product or one of its
 * sizes any more (say, a product was removed) are skipped.
 *
 * If the database can't be reached, it doesn't throw: it returns an empty
 * cart with `error` set. That way the header's bag never breaks a page,
 * and the cart page can say what happened.
 *
 * `cache` means it runs once per request, however many places ask (the
 * header's bag and the cart page).
 */
export const getCart = cache(async (): Promise<Cart | null> => {
  const user = await getUser();
  if (!user) return null;

  const supabase = await createClient();
  // No filter on user_id needed: the database's own rules (Row Level
  // Security) only ever return this shopper's rows.
  const { data, error } = await supabase
    .from("cart_items")
    .select("product_slug, size, quantity")
    .order("created_at");
  if (error) {
    // The full details, for the terminal running the app.
    console.error(`Reading the cart failed: ${error.code} ${error.message}`);
    return {
      lines: [],
      count: 0,
      subtotal: 0,
      error: cartErrorMessage(
        error.code,
        "Your cart couldn't be loaded. Please refresh the page to try again.",
      ),
    };
  }

  const lines: CartLine[] = [];
  for (const row of data) {
    const product = findProduct(String(row.product_slug));
    const size = String(row.size);
    if (!product || !isSizeOf(product, size)) continue;
    const quantity = clampQuantity(Number(row.quantity));
    lines.push({ product, size, quantity, lineTotal: product.price * quantity });
  }

  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: lines.reduce((sum, line) => sum + line.lineTotal, 0),
    error: null,
  };
});

/** True when `size` is one of the sizes this product comes in. */
export function isSizeOf(product: Product, size: string): boolean {
  return kindDetails[product.category].sizes.includes(size);
}

/** Keeps a quantity between 1 and MAX_QUANTITY. */
export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
}

/** A plain explanation for a failed cart read or write. A missing table
 *  means supabase/cart.sql hasn't been run yet, so it says how to fix it.
 *  Anything else gets `fallback`. */
export function cartErrorMessage(
  code: string | undefined,
  fallback: string,
): string {
  if (code === "PGRST205" || code === "42P01") {
    return "The cart table doesn't exist yet. Open Supabase's SQL Editor, paste in supabase/cart.sql from the project folder, and click Run.";
  }
  return fallback;
}

/**
 * Takes the lines that were just paid for out of the shopper's cart: each
 * product in each size. Anything added in another tab while paying stays.
 * Removing a line that's already gone does nothing, so this is safe to run
 * twice (for example, if the confirmation page is reloaded).
 */
export async function removePaidLines(
  userId: string,
  lines: { slug: string; size: string }[],
): Promise<void> {
  const supabase = await createClient();
  for (const { slug, size } of lines) {
    const { error } = await supabase
      .from("cart_items")
      .delete()
      .eq("user_id", userId)
      .eq("product_slug", slug)
      .eq("size", size);
    if (error) {
      console.error(`Emptying the cart failed: ${error.code} ${error.message}`);
    }
  }
}
