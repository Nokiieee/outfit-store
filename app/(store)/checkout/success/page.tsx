import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ShopBanner } from "@/components/shop-banner";
import { getUser } from "@/lib/auth";
import { getPaidOrder, type OrderLine, type PaidOrder } from "@/lib/checkout";
import { formatPrice, sizeLabel } from "@/lib/products";

export const metadata: Metadata = { title: "Order confirmed" };

// Stripe sends shoppers here (through /checkout/complete) after they pay.
// The banner is the same for everyone and shows at once. The order depends
// on the address and on who's signed in, so it waits inside <Suspense>.
export default function OrderConfirmedPage({
  searchParams,
}: PageProps<"/checkout/success">) {
  return (
    <>
      <ShopBanner
        title="Checkout"
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Cart", href: "/cart" },
          { name: "Order confirmed" },
        ]}
        products={[]}
      />
      <div className="shell py-12 md:py-16">
        <Suspense fallback={<OrderSkeleton />}>
          <OrderDetails searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function OrderDetails({
  searchParams,
}: Pick<PageProps<"/checkout/success">, "searchParams">) {
  const { session_id } = await searchParams;
  const user = await getUser();
  if (!user) redirect("/sign-in");

  // Checked with Stripe: only a paid order of this shopper is shown.
  const order =
    typeof session_id === "string" ? await getPaidOrder(session_id, user.id) : null;
  if (!order) return <OrderNotFound />;

  return <Confirmation order={order} />;
}

function Confirmation({ order }: { order: PaidOrder }) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex flex-col items-center text-center">
        <span className="grid size-14 place-items-center rounded-full bg-brand">
          <Check aria-hidden="true" className="size-7" strokeWidth={2} />
        </span>
        <h2 className="mt-6 text-[1.75rem] leading-tight font-bold tracking-[-0.02em] md:text-[2.25rem]">
          Order confirmed
        </h2>
        <p className="mt-3 max-w-[46ch] text-ink-soft">
          Thank you for your order. Your payment went through
          {order.email ? (
            <>
              {" "}
              for <span className="font-semibold text-ink">{order.email}</span>
            </>
          ) : null}
          .
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Order number{" "}
          <span className="font-semibold text-ink tabular-nums">{order.reference}</span>
        </p>
      </div>

      <section
        aria-labelledby="order-items-title"
        className="mt-10 rounded-lg bg-mist p-6 md:p-8"
      >
        <h3 id="order-items-title" className="text-lg font-semibold">
          What you ordered
        </h3>
        <ul className="mt-2">
          {order.lines.map((line) => (
            <OrderLineRow key={`${line.slug}-${line.size}`} line={line} />
          ))}
        </ul>
        <dl className="flex justify-between border-t border-line pt-4 text-base font-semibold">
          <dt>Total paid</dt>
          <dd className="tabular-nums">{formatPrice(order.total)}</dd>
        </dl>
        <p className="mt-4 text-xs leading-5 text-ink-soft">
          This was a Stripe test payment, so no real money was charged.
        </p>
      </section>

      <div className="mt-10 flex justify-center">
        <Link href="/shop" className="btn btn-solid">
          Continue shopping
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}

function OrderLineRow({ line }: { line: OrderLine }) {
  const { product, name, size, quantity, amount } = line;

  return (
    <li className="flex items-center gap-4 border-b border-line py-4">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-tile">
        {product ? (
          <Image
            src={product.cutout}
            alt=""
            fill
            sizes="4rem"
            className="lifted object-contain p-[12%]"
          />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">
          {product ? (
            <Link
              href={`/products/${product.slug}`}
              className="hover:underline hover:underline-offset-4"
            >
              {name}
            </Link>
          ) : (
            name
          )}
        </p>
        <p className="mt-1 text-sm text-ink-soft">
          {product ? `${product.color} · ` : null}
          {size ? sizeLabel(size) : null}
          {quantity > 1 ? ` · ${quantity} pieces` : null}
        </p>
      </div>
      <p className="font-semibold tabular-nums">{formatPrice(amount)}</p>
    </li>
  );
}

/** A made-up or someone else's order number, or a payment that didn't go through. */
function OrderNotFound() {
  return (
    <div className="flex flex-col items-center py-8 text-center md:py-12">
      <h2 className="text-[1.75rem] leading-tight font-bold tracking-[-0.02em] md:text-[2.25rem]">
        We couldn’t find that order
      </h2>
      <p className="mt-3 max-w-[44ch] text-ink-soft">
        It may belong to another account, or its payment didn’t go through.
        Nothing was taken out of your cart.
      </p>
      <Link href="/cart" className="btn btn-solid mt-8">
        Back to your cart
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

/** Pale blocks in the confirmation's layout, shown while Stripe is asked. */
function OrderSkeleton() {
  return (
    <div className="mx-auto max-w-2xl">
      <p role="status" className="sr-only">
        Loading your order
      </p>
      <div aria-hidden="true" className="flex flex-col items-center">
        <div className="size-14 rounded-full bg-tile" />
        <div className="mt-6 h-9 w-64 max-w-full rounded-sm bg-tile" />
        <div className="mt-3 h-5 w-80 max-w-full rounded-sm bg-tile" />
        <div className="mt-10 h-64 w-full rounded-lg bg-tile" />
      </div>
    </div>
  );
}
