import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCategoryIndex, products } from "@/lib/products";

// Tiles per row from 768px up, like the reference. Below that it's two.
const COLUMNS = 4;

// Every tile's size. On phones and small tablets the height is fixed
// (8rem, then 10rem). From 768px up the tile has the reference's shape,
// a little wider than tall (8:7), but never taller than 20rem.
const TILE_SIZE = "h-32 sm:h-40 md:h-auto md:aspect-[8/7] md:max-h-80";

// Inside spacing and name size, smaller on phones where tiles are narrow.
const TILE_PADDING = "p-3 sm:p-4 md:p-5";
const NAME_SIZE = "text-[0.9375rem] sm:text-lg md:text-xl";

/**
 * The category tiles right under the hero, reaching almost to the screen
 * edges: four per row from 768px up, two per row below that. All tiles are
 * the same width, and a tile alone on the last row keeps that width.
 *
 * A category with products shows its first product and links to the
 * category page. An empty one says "Coming soon" and isn't a link.
 * While there are fewer categories than columns, a black "Shop all" tile
 * fills the row. With a 4th category it goes away by itself.
 */
export function CategoryTiles() {
  const categories = getCategoryIndex();
  const showShopAll = categories.length < COLUMNS;

  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="px-4 pt-4 md:px-5 md:pt-5"
    >
      <h2 id="categories-title" className="sr-only">
        Shop by category
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
        {categories.map((category) => {
          const cover = products.find((p) => p.category === category.slug);

          return (
            <li key={category.slug}>
              {category.count > 0 && cover ? (
                <Link
                  href={category.href}
                  className={`group relative flex overflow-hidden rounded-lg bg-brand ${TILE_PADDING} ${TILE_SIZE}`}
                >
                  {/* Sized by the tile's height, so it fits whether the
                      tile is square or wide. It grows in steps as tiles
                      get bigger, and stays clear of the name. */}
                  <div className="lifted absolute -top-[6%] -right-[3%] aspect-[1.08] h-[62%] rotate-6 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 sm:h-[72%] lg:-top-[8%] lg:h-[85%]">
                    <Image
                      src={cover.cutout}
                      alt=""
                      fill
                      sizes="(min-width: 100rem) 19rem, (min-width: 64rem) 19vw, (min-width: 48rem) 16vw, (min-width: 40rem) 9rem, 6rem"
                      className="object-contain"
                    />
                  </div>
                  <TileLabel name={category.name} />
                </Link>
              ) : (
                <div
                  className={`flex flex-col justify-between rounded-lg bg-tile ${TILE_PADDING} ${TILE_SIZE}`}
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

        {showShopAll && (
          <li>
            <Link
              href="/shop"
              className={`group flex rounded-lg bg-ink text-white ${TILE_PADDING} ${TILE_SIZE}`}
            >
              <TileLabel name="Shop all" srSuffix=" products" />
            </Link>
          </li>
        )}
      </ul>
    </section>
  );
}

/** The name at the bottom left and the arrow at the bottom right. The
 *  arrow nudges right when the tile is hovered. */
function TileLabel({ name, srSuffix }: { name: string; srSuffix?: string }) {
  return (
    <span className="relative mt-auto flex w-full items-center justify-between gap-2 sm:gap-4">
      <span className={`font-semibold ${NAME_SIZE}`}>
        {name}
        {srSuffix && <span className="sr-only">{srSuffix}</span>}
      </span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 sm:size-5"
      />
    </span>
  );
}
