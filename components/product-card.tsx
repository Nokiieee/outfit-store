import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { ComingSoonButton } from "./coming-soon-button";

/**
 * One product: the cut-out photo on a pale tile, a favorites heart, then
 * the name, the price and the color. The whole card is clickable: the
 * name's link stretches over the card (its ::after covers it), and the
 * heart sits on top as a separate button.
 */
type ProductCardProps = {
  product: Product;
  /** How wide the photo shows at each screen width, so the browser
   *  downloads a copy that's big enough and no bigger. */
  sizes?: string;
};

export function ProductCard({
  product,
  sizes = "(min-width: 48rem) 22vw, 45vw",
}: ProductCardProps) {
  return (
    <article className="group relative rounded-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ink">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-tile">
        <Image
          src={product.cutout}
          alt=""
          fill
          sizes={sizes}
          className="lifted object-contain p-[14%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
        />
      </div>

      <ComingSoonButton
        label="Save to favorites"
        icon={Heart}
        className="absolute top-1.5 right-1.5 z-10"
      />

      <h3 className="mt-4 text-[0.9375rem] font-semibold">
        <Link
          href={`/products/${product.slug}`}
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {product.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-ink-soft">{formatPrice(product.price)}</p>
      <div className="mt-3 flex items-center">
        <span
          aria-hidden="true"
          className="size-4 rounded-full border border-ink/20 outline outline-offset-2 outline-ink"
          style={{ backgroundColor: product.swatch }}
        />
        <span className="sr-only">{`Color: ${product.color}`}</span>
      </div>
    </article>
  );
}
