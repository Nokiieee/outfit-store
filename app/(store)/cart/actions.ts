"use server";

// Add to the cart, change a quantity, remove a line. These run on the
// server. Anyone can send a request to an action directly, not just
// through our buttons, so each one checks who's signed in and what was
// sent before touching the database.

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { cartErrorMessage, clampQuantity, isSizeOf, MAX_QUANTITY } from "@/lib/cart";
import { signInPath } from "@/lib/next-path";
import { findProduct } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

/** What the "Add to cart" form shows after a try. */
export type AddToCartState =
  | { status: "idle" }
  | { status: "added"; quantity: number }
  | { status: "error"; message: string };

const TRY_AGAIN = "That didn't work. Please try again.";

export async function addToCart(
  _previous: AddToCartState,
  formData: FormData,
): Promise<AddToCartState> {
  const { product, size } = readLine(formData);
  if (!product) return { status: "error", message: "This product isn't available." };
  if (!size) return { status: "error", message: "Pick a size first." };
  if (!isSizeOf(product, size)) {
    return { status: "error", message: "Pick one of the sizes shown." };
  }

  // Signed out: sign in first, then come back to this product with the
  // same size already picked.
  const user = await getUser();
  if (!user) {
    redirect(
      signInPath(`/products/${product.slug}?size=${encodeURIComponent(size)}`),
    );
  }

  const supabase = await createClient();
  const { data: existing, error: readError } = await supabase
    .from("cart_items")
    .select("quantity")
    .eq("user_id", user.id)
    .eq("product_slug", product.slug)
    .eq("size", size)
    .maybeSingle();
  if (readError) return failed(readError.code);

  // Already in the cart: one more of it. Otherwise, a new line.
  let quantity = 1;
  if (existing) {
    if (existing.quantity >= MAX_QUANTITY) {
      return {
        status: "error",
        message: `You already have ${MAX_QUANTITY} in your cart, the most for one item.`,
      };
    }
    quantity = existing.quantity + 1;
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("user_id", user.id)
      .eq("product_slug", product.slug)
      .eq("size", size);
    if (error) return failed(error.code);
  } else {
    const { error } = await supabase
      .from("cart_items")
      .insert({ user_id: user.id, product_slug: product.slug, size, quantity });
    if (error) return failed(error.code);
  }

  // Redraw the page in the same trip, so the bag's count goes up.
  refresh();
  return { status: "added", quantity };
}

/** The − and + buttons on the cart page. Each sends the new quantity. */
export async function setQuantity(formData: FormData) {
  const user = await getUser();
  if (!user) redirect(signInPath("/cart"));

  const { product, size } = readLine(formData);
  const wanted = Number(formData.get("quantity"));
  if (!product || !Number.isFinite(wanted)) return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("cart_items")
    .update({ quantity: clampQuantity(wanted) })
    .eq("user_id", user.id)
    .eq("product_slug", product.slug)
    .eq("size", size);
  if (error) throw new Error(cartErrorMessage(error.code, TRY_AGAIN));

  refresh();
}

/** The Remove button on the cart page. */
export async function removeFromCart(formData: FormData) {
  const user = await getUser();
  if (!user) redirect(signInPath("/cart"));

  const { product, size } = readLine(formData);
  if (!product) return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("user_id", user.id)
    .eq("product_slug", product.slug)
    .eq("size", size);
  if (error) throw new Error(cartErrorMessage(error.code, TRY_AGAIN));

  refresh();
}

/** Which product and size a form is about. */
function readLine(formData: FormData) {
  return {
    product: findProduct(String(formData.get("product") ?? "")),
    size: String(formData.get("size") ?? ""),
  };
}

function failed(code: string | undefined): AddToCartState {
  return { status: "error", message: cartErrorMessage(code, TRY_AGAIN) };
}
