import { ChevronDown, Heart } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Breadcrumb } from "@/components/breadcrumb";
import { ComingSoonButton } from "@/components/coming-soon-button";
import { ProductGrid } from "@/components/product-grid";
import { SizePicker } from "@/components/size-picker";
import {
  findProduct,
  formatPrice,
  getCategory,
  getRelatedProducts,
  kindDetails,
  products,
} from "@/lib/products";

// One page per product: /products/dark-mode-only-tee and so on. Listing
// them here lets Next.js build every one ahead of time.
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: kindDetails[product.category].summary(product),
  };
}

// Every product page shares one "shell" that Next.js can show the moment a
// product is clicked: the placeholder below. Only the part inside
// <Suspense> reads the address to find the product, so the shell doesn't
// have to wait for it.
export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductView params={params} />
    </Suspense>
  );
}

async function ProductView({
  params,
}: Pick<PageProps<"/products/[slug]">, "params">) {
  const product = findProduct((await params).slug);
  // An address like /products/socks gets the "page not found" page.
  if (!product) notFound();

  const category = getCategory(product.category);
  const kind = kindDetails[product.category];
  const { measurements } = kind;
  const summary = kind.summary(product);

  return (
    <>
      <div className="shell pt-6 md:pt-8">
        <Breadcrumb
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Shop", href: "/shop" },
            { name: category.name, href: `/shop/${category.slug}` },
            { name: product.name },
          ]}
        />

        <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* The photo stays in view while the details beside it scroll. */}
          <div className="md:sticky md:top-8 md:self-start">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-tile">
              <Image
                src={product.cutout}
                alt={summary}
                fill
                sizes="(min-width: 90rem) 40rem, (min-width: 48rem) 45vw, 90vw"
                loading="eager"
                fetchPriority="high"
                className="lifted object-contain p-[12%]"
              />
            </div>
          </div>

          <div className="md:py-2">
            <h1 className="text-[2rem] leading-tight font-bold tracking-[-0.02em] md:text-[2.5rem]">
              {product.name}
            </h1>
            <p className="mt-2 text-xl font-medium">
              {formatPrice(product.price)}
            </p>
            <p className="mt-5 max-w-[42ch] leading-7 text-ink-soft">
              {summary}
            </p>

            <div className="mt-8">
              <p className="text-sm font-semibold">
                Color:{" "}
                <span className="font-normal text-ink-soft">
                  {product.color}
                </span>
              </p>
              <span
                aria-hidden="true"
                className="mt-3 block size-7 rounded-full border border-ink/20 outline outline-offset-2 outline-ink"
                style={{ backgroundColor: product.swatch }}
              />
            </div>

            {/* The cart will read the chosen size from this form. */}
            <form aria-label="Add to cart" className="mt-8">
              <SizePicker sizes={kind.sizes} />
              <div className="mt-8 flex gap-3">
                <button
                  type="button"
                  aria-disabled="true"
                  title="Add to cart: coming soon"
                  className="btn btn-solid flex-1 cursor-default hover:bg-ink"
                >
                  Add to cart
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[0.625rem] font-semibold tracking-[0.05em] uppercase">
                    Soon
                  </span>
                </button>
                <ComingSoonButton
                  label="Save to favorites"
                  icon={Heart}
                  className="size-12 shrink-0 border border-line"
                />
              </div>
            </form>

            <div className="mt-10 border-t border-line">
              <FoldOut title="Details" open>
                <ul className="list-disc space-y-1.5 pl-5">
                  {kind.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </FoldOut>

              <FoldOut title="Size & fit">
                <p>{kind.fit}</p>
                {measurements ? (
                  <>
                    <table className="mt-4 w-full max-w-sm text-left tabular-nums">
                      <caption className="sr-only">
                        Measurements in centimeters
                      </caption>
                      <thead>
                        <tr className="text-ink">
                          <th scope="col" className="py-2 font-semibold">
                            Size
                          </th>
                          <th scope="col" className="py-2 font-semibold">
                            Chest width
                          </th>
                          <th scope="col" className="py-2 font-semibold">
                            Length
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {kind.sizes.map((size, i) => (
                          <tr key={size} className="border-t border-line">
                            <th scope="row" className="py-2 font-medium text-ink">
                              {size}
                            </th>
                            <td className="py-2">{measurements[i].chest} cm</td>
                            <td className="py-2">{measurements[i].length} cm</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="mt-3">
                      Measured flat: chest width is armpit to armpit, and
                      length runs from the top of the shoulder to the hem.
                    </p>
                  </>
                ) : null}
              </FoldOut>

              <FoldOut title="Shipping & returns">
                <p>
                  Wearly is a portfolio project, so nothing here is for sale,
                  nothing ships and there’s nothing to return. Checkout will
                  use Stripe’s test mode: only test cards work, and no real
                  card is ever charged.
                </p>
              </FoldOut>
            </div>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="related-title"
        className="shell py-16 md:py-24"
      >
        <h2
          id="related-title"
          className="text-center text-[2rem] leading-tight font-bold tracking-[-0.02em] md:text-[2.75rem]"
        >
          You may also like
        </h2>
        <div className="mt-10 md:mt-14">
          <ProductGrid products={getRelatedProducts(product)} />
        </div>
      </section>
    </>
  );
}

/** Pale blocks in the page's layout, shown for a moment while a product
 *  loads after a click. */
function ProductSkeleton() {
  return (
    <div className="shell pt-6 md:pt-8">
      <p role="status" className="sr-only">
        Loading product
      </p>
      <div aria-hidden="true">
        <div className="flex h-5 items-center">
          <div className="h-4 w-64 max-w-full rounded-sm bg-tile" />
        </div>
        <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="aspect-square rounded-lg bg-tile" />
          <div className="md:py-2">
            <div className="h-10 w-3/4 rounded-sm bg-tile md:h-12" />
            <div className="mt-3 h-6 w-20 rounded-sm bg-tile" />
            <div className="mt-6 h-4 w-full max-w-[42ch] rounded-sm bg-tile" />
            <div className="mt-10 flex gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-11 w-14 rounded-[0.125rem] bg-tile" />
              ))}
            </div>
            <div className="mt-8 h-12 rounded-[0.125rem] bg-tile" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * A section that opens and closes when its title is clicked. It's the
 * browser's own <details> element, so it needs no JavaScript and works
 * with the keyboard and screen readers by itself.
 */
function FoldOut({
  title,
  open = false,
  children,
}: {
  title: string;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex h-14 cursor-pointer list-none items-center justify-between gap-4 text-[0.9375rem] font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="pb-6 text-sm leading-6 text-ink-soft">{children}</div>
    </details>
  );
}
