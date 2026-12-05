import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export type Crumb = { name: string; href?: string };

type ShopBannerProps = {
  title: string;
  /** The trail to this page: Home › Shop › T-shirts. The last one, with
   *  no href, is this page. */
  crumbs: Crumb[];
  /** Up to two products for the right side. With none, the banner is
   *  text only. */
  products: Product[];
};

/**
 * The top of the shop pages, like Guza's: the title and the trail on the
 * left, and shirts on the right, big enough to be cut off by the bottom
 * and the right edge of the page.
 */
// Where the cut-outs sit. Clothes are big and cut off by the edges, like
// Guza's sweaters. Caps are wide and short: cut off, they stop looking like
// caps, so they're shown smaller and whole.
const placements = {
  clothes: {
    back: "top-[18%] left-0 w-[50%] -rotate-6 md:top-[16%] md:left-[2%] md:w-[52%]",
    front:
      "top-[8%] right-[-4%] w-[54%] rotate-3 md:top-[6%] md:right-[-12%] md:w-[58%]",
    solo: "top-[10%] left-[18%] w-[62%] rotate-3",
  },
  caps: {
    back: "top-1/2 left-[6%] w-[44%] -translate-y-[56%] -rotate-6 md:left-[10%] md:w-[40%] lg:w-[36%]",
    front:
      "top-1/2 left-[42%] w-[46%] -translate-y-[44%] rotate-3 md:w-[42%] lg:w-[38%]",
    solo: "top-1/2 left-[24%] w-[50%] -translate-y-1/2 rotate-3 lg:w-[40%]",
  },
};

export function ShopBanner({ title, crumbs, products }: ShopBannerProps) {
  const [front, back] = products;
  const place =
    front?.category === "caps" ? placements.caps : placements.clothes;

  return (
    <section aria-labelledby="shop-title" className="overflow-hidden bg-mist">
      <div
        className={`shell grid md:grid-cols-12 ${front ? "md:min-h-[17rem] lg:min-h-[21rem]" : ""}`}
      >
        <div className="self-center pt-10 pb-8 md:col-span-5 md:py-14 lg:col-span-4">
          <h1
            id="shop-title"
            className="text-[2.75rem] leading-none font-bold tracking-[-0.03em] md:text-[3.5rem]"
          >
            {title}
          </h1>
          <nav aria-label="Breadcrumb" className="mt-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm">
              {crumbs.map((crumb, i) => (
                <li key={crumb.name} className="flex items-center gap-1.5">
                  {i > 0 ? (
                    <ChevronRight
                      aria-hidden="true"
                      className="size-3.5 text-ink-soft"
                    />
                  ) : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:underline">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink-soft">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* Decorative: the same shirts are listed, with names, below. */}
        {front ? (
          <div
            aria-hidden="true"
            className="relative h-44 sm:h-56 md:col-span-7 md:h-auto lg:col-span-8"
          >
            {back ? (
              <Cutout product={back} className={place.back} />
            ) : null}
            <Cutout
              product={front}
              priority
              className={back ? place.front : place.solo}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Cutout({
  product,
  className,
  priority = false,
}: {
  product: Product;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={`lifted absolute aspect-[1.08] ${className}`}>
      <Image
        src={product.cutout}
        alt=""
        fill
        sizes="(min-width: 64rem) 34vw, (min-width: 48rem) 36vw, 54vw"
        loading="eager"
        fetchPriority={priority ? "high" : undefined}
        className="object-contain"
      />
    </div>
  );
}
