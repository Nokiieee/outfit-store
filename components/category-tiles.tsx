import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCategoryIndex, products } from "@/lib/products";

// Tiles per row from 768px up, like the reference. Below that it's two.
const COLUMNS = 4;

// Every tile's size. While the tiles are in two rows (below 768px) the
// height is fixed: 6.4rem on phones, 8rem from 640px.
//
// In one row (768px up) the height follows the tile's width, so tiles grow
// on wide screens and never leave gaps, but it never drops below 9.85rem
// (about 158px, the height at a 1301px-wide screen):
//   height = max(9.85rem, tile width × 21/40)
//   tile width = (row width − 3 gaps of 1.25rem) ÷ 4
// `100cqw` is the row's width (the list is a size "container", see
// `@container` below), so × 21/40 ÷ 4 becomes × 0.13125.
// It's a formula instead of `aspect-ratio` + `min-height` on purpose: with
// aspect-ratio, the browser turns a minimum height into a minimum width,
// which would push tiles out of their columns on narrower screens.
const TILE_SIZE =
  "h-[6.4rem] sm:h-32 md:h-[max(9.85rem,calc((100cqw_-_3.75rem)*0.13125))]";

// Inside spacing and name size, smaller where tiles are narrow or short.
const TILE_PADDING = "p-3 sm:p-4 lg:p-5";
const NAME_SIZE = "text-[0.9375rem] sm:text-lg lg:text-xl";

// The photo on the "Shop all" tile: a mix of t-shirts, hoodies and caps.
const SHOP_ALL_IMAGE = "/categories/shop-all.webp";

/**
 * The category tiles right under the hero, reaching almost to the screen
 * edges: four per row from 768px up, two per row below that. All tiles are
 * the same width, and a tile alone on the last row keeps that width.
 *
 * A category with products links to the category page. If it has its own
 * photo (`image` in lib/products.ts), the photo fills the tile and the
 * name is white. If not, the tile is blue with its first product cut out.
 * An empty category says "Coming soon" and isn't a link.
 * While there are fewer categories than columns, a "Shop all" tile with a
 * photo of every kind of product fills the row. With a 4th category it
 * goes away by itself.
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
      <ul className="@container grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
        {categories.map((category) => {
          const cover = products.find((p) => p.category === category.slug);

          return (
            <li key={category.slug}>
              {category.count > 0 && cover ? (
                <Link
                  href={category.href}
                  // A photo tile is dark underneath, so the white name is
                  // readable even before the photo has loaded.
                  className={`group relative flex overflow-hidden rounded-lg ${category.image ? "bg-ink text-white" : "bg-brand"} ${TILE_PADDING} ${TILE_SIZE}`}
                >
                  {category.image ? (
                    <TilePhoto src={category.image} />
                  ) : (
                    // Top and bottom are pinned: the cut-out runs from just
                    // above the tile's top edge down to just above the name
                    // row (`bottom-*` = that row's height). Its width
                    // follows from its shape. So however short the tile
                    // gets, it never covers the name or the arrow.
                    <div className="lifted absolute -top-[6%] -right-[3%] bottom-10 aspect-[1.08] rotate-6 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 sm:bottom-12 lg:-top-[8%] lg:bottom-13">
                      <Image
                        src={cover.cutout}
                        alt=""
                        fill
                        sizes="(min-width: 64rem) 13vw, (min-width: 48rem) 8rem, (min-width: 40rem) 6rem, 5rem"
                        className="object-contain"
                      />
                    </div>
                  )}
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
              className={`group relative flex overflow-hidden rounded-lg bg-ink text-white ${TILE_PADDING} ${TILE_SIZE}`}
            >
              <TilePhoto src={SHOP_ALL_IMAGE} />
              <TileLabel name="Shop all" srSuffix=" products" />
            </Link>
          </li>
        )}
      </ul>
    </section>
  );
}

/** A photo filling the whole tile, with a soft dark fade at the bottom.
 *  The tile must be `relative` and `overflow-hidden`, with a dark
 *  background and white text. The photo zooms in a little on hover. */
function TilePhoto({ src }: { src: string }) {
  return (
    <>
      {/* `object-cover` crops whatever doesn't fit the tile's shape,
          evenly from both sides, so the middle always shows. */}
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 48rem) 25vw, 50vw"
        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
      />
      {/* The fade keeps the white name readable over light parts of the
          photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-ink/60 to-transparent to-55%"
      />
    </>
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
