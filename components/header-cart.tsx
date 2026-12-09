import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { getCart } from "@/lib/cart";

/**
 * The header's bag with how many items are in the cart. The count is only
 * known when a page is asked for, so this sits inside <Suspense>, with
 * <CartLink count={0} /> showing until it arrives.
 */
export async function HeaderCart() {
  // Signed out, or the cart couldn't be read: no count.
  const cart = await getCart();
  return <CartLink count={cart?.count ?? 0} />;
}

/** The bag icon, linking to the cart, with a count when there's one. */
export function CartLink({ count }: { count: number }) {
  return (
    <Link href="/cart" className="icon-btn relative">
      <ShoppingBag aria-hidden="true" className="size-5" strokeWidth={1.75} />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute top-1.5 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[0.625rem] leading-none font-semibold text-white tabular-nums"
        >
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
      <span className="sr-only">
        {count === 1 ? "Cart, 1 item" : `Cart, ${count} items`}
      </span>
    </Link>
  );
}
