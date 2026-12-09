import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { QuantityStepper, RemoveButton } from "@/components/cart-line-controls";
import { ShopBanner } from "@/components/shop-banner";
import { getCart, MAX_QUANTITY, type CartLine } from "@/lib/cart";
import { signInPath } from "@/lib/next-path";
import { formatPrice } from "@/lib/products";

export const metadata: Metadata = { title: "Cart" };

// The banner is the same for everyone, so it's built ahead of time and
// shows at once. What's in the cart depends on who's signed in, so that
// part waits inside <Suspense>.
export default function CartPage() {
  return (
    <>
      <ShopBanner
        title="Cart"
        crumbs={[{ name: "Home", href: "/" }, { name: "Cart" }]}
        products={[]}
      />
      <div className="shell py-12 md:py-16">
        <Suspense fallback={<CartSkeleton />}>
          <CartContents />
        </Suspense>
      </div>
    </>
  );
}

async function CartContents() {
  const cart = await getCart();
  // proxy.ts already sends signed-out visitors to sign in. This is the
  // real check, in case the proxy is ever skipped.
  if (!cart) redirect(signInPath("/cart"));
  if (cart.error) {
    return (
      <p role="alert" className="rounded-[0.375rem] bg-danger/8 px-4 py-3 text-sm text-danger">
        {cart.error}
      </p>
    );
  }
  if (cart.lines.length === 0) return <EmptyCart />;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16">
      <section aria-labelledby="cart-items-title">
        <h2 id="cart-items-title" className="sr-only">
          Items in your cart
        </h2>
        <ul className="border-t border-line">
          {cart.lines.map((line) => (
            <CartLineRow key={`${line.product.slug}-${line.size}`} line={line} />
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="summary-title"
        className="rounded-lg bg-mist p-6 md:p-8 lg:sticky lg:top-8"
      >
        <h2 id="summary-title" className="text-lg font-semibold">
          Order summary
        </h2>
        <dl className="mt-6 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-soft">Items</dt>
            <dd className="tabular-nums">{cart.count}</dd>
          </div>
          <div className="mt-4 flex justify-between border-t border-line pt-4 text-base font-semibold">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatPrice(cart.subtotal)}</dd>
          </div>
        </dl>

        {/* Checkout comes with the Stripe step. */}
        <button
          type="button"
          aria-disabled="true"
          title="Checkout: coming soon"
          className="btn btn-solid mt-6 w-full cursor-default hover:bg-ink"
        >
          Checkout
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[0.625rem] font-semibold tracking-[0.05em] uppercase">
            Soon
          </span>
        </button>
        <p className="mt-4 text-xs leading-5 text-ink-soft">
          Wearly is a portfolio project. Checkout will use Stripe’s test mode,
          so no real card is ever charged.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block text-sm font-semibold underline underline-offset-4 hover:no-underline"
        >
          Continue shopping
        </Link>
      </section>
    </div>
  );
}

function CartLineRow({ line }: { line: CartLine }) {
  const { product, size, quantity, lineTotal } = line;
  const href = `/products/${product.slug}`;
  const oneSize = size === "One size";
  const sizeText = oneSize ? size : `Size ${size}`;
  // For screen readers: "Ctrl+Z Hoodie, size M".
  const label = `${product.name}, ${oneSize ? "one size" : `size ${size}`}`;

  return (
    <li className="flex gap-4 border-b border-line py-6 sm:gap-6">
      {/* The photo links to the product too, but only for the mouse: the
          name is the link for keyboards and screen readers. */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-tile sm:size-32"
      >
        <Image
          src={product.cutout}
          alt=""
          fill
          sizes="8rem"
          className="lifted object-contain p-[12%]"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-semibold">
              <Link href={href} className="hover:underline hover:underline-offset-4">
                {product.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-ink-soft">
              {product.color} · {sizeText}
            </p>
            {quantity > 1 ? (
              <p className="mt-1 text-sm text-ink-soft">
                {formatPrice(product.price)} each
              </p>
            ) : null}
          </div>
          <p className="font-semibold tabular-nums">{formatPrice(lineTotal)}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <QuantityStepper
            slug={product.slug}
            size={size}
            label={label}
            quantity={quantity}
            max={MAX_QUANTITY}
          />
          <RemoveButton slug={product.slug} size={size} label={label} />
        </div>
      </div>
    </li>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center py-8 text-center md:py-12">
      <h2 className="text-[1.75rem] leading-tight font-bold tracking-[-0.02em] md:text-[2.25rem]">
        Your cart is empty
      </h2>
      <p className="mt-3 max-w-[40ch] text-ink-soft">
        Find something you like, pick a size and add it to your cart.
      </p>
      <Link href="/shop" className="btn btn-solid mt-8">
        Shop all products
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

/** Pale blocks in the cart's layout, shown for a moment while it loads. */
function CartSkeleton() {
  return (
    <div>
      <p role="status" className="sr-only">
        Loading your cart
      </p>
      <div
        aria-hidden="true"
        className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16"
      >
        <div className="border-t border-line">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-4 border-b border-line py-6 sm:gap-6">
              <div className="size-24 shrink-0 rounded-lg bg-tile sm:size-32" />
              <div className="flex-1">
                <div className="h-5 w-48 max-w-full rounded-sm bg-tile" />
                <div className="mt-2 h-4 w-28 rounded-sm bg-tile" />
              </div>
            </div>
          ))}
        </div>
        <div className="h-64 rounded-lg bg-tile" />
      </div>
    </div>
  );
}
