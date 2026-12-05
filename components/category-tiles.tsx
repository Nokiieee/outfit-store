import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCategoryIndex, products } from "@/lib/products";

// Every tile is this tall. On phones it's a fixed 8rem. From 640px up it's
// 18% of the screen width (about 260px on a 1440px screen), but never under
// 10rem or over 18rem.
const TILE_HEIGHT = "h-32 sm:h-[clamp(10rem,18vw,18rem)]";

// Inside spacing and name size, smaller on phones where tiles are narrow.
const TILE_PADDING = "p-3 sm:p-4 md:p-5";
const NAME_SIZE = "text-[0.9375rem] sm:text-lg md:text-xl";

/**
 * One tile per category, right under the hero, reaching almost to the
 * screen edges. Every tile is the same width:
 * - on phones, two per row; an odd last tile stays the same width;
 * - from 640px up, the grid fits as many equal columns as there's room
 *   for, each at least 13rem wide. On a wide screen every category shares
 *   one row, and a new category makes room for itself.
 *
 * A category with products shows its first product and links to the
 * category page. An empty one says "Coming soon" and isn't a link.
 */
export function CategoryTiles() {
  const categories = getCategoryIndex();

  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="px-4 pt-4 md:px-5 md:pt-5"
    >
      <h2 id="categories-title" className="sr-only">
        Shop by category
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] sm:gap-4 md:gap-5">
        {categories.map((category) => {
          const cover = products.find((p) => p.category === category.slug);

          return (
            <li key={category.slug}>
              {category.count > 0 && cover ? (
                <Link
                  href={category.href}
                  className={`group relative flex overflow-hidden rounded-lg bg-brand ${TILE_PADDING} ${TILE_HEIGHT}`}
                >
                  {/* Sized by the tile's height, so it fits whether the
                      tile is square or wide. It grows in steps as tiles
                      get bigger, and stays clear of the name. */}
                  <div className="lifted absolute -top-[6%] -right-[3%] aspect-[1.08] h-[62%] rotate-6 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 sm:h-[72%] lg:-top-[8%] lg:h-[85%]">
                    <Image
                      src={cover.cutout}
                      alt=""
                      fill
                      sizes="(min-width: 100rem) 17rem, (min-width: 64rem) 17vw, (min-width: 40rem) 9rem, 6rem"
                      className="object-contain"
                    />
                  </div>
                  <span className="relative mt-auto flex w-full items-center justify-between gap-2 sm:gap-4">
                    <span className={`font-semibold ${NAME_SIZE}`}>
                      {category.name}
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 sm:size-5" />
                  </span>
                </Link>
              ) : (
                <div
                  className={`flex flex-col justify-between rounded-lg bg-tile ${TILE_PADDING} ${TILE_HEIGHT}`}
                >
                  <span className="self-start rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft">
                    Coming soon
                  </span>
                  <span className={`font-semibold text-ink-soft ${NAME_SIZE}`}>
                    {category.name}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
