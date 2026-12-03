import type { Product } from "@/lib/products";
import type { Columns } from "@/lib/shop";
import { ProductCard } from "./product-card";

// The shop grid at each products-per-row choice: the grid columns on big
// screens, and how wide each photo shows (for the browser's download).
const shopLayouts: Record<Columns, { grid: string; sizes: string }> = {
  2: {
    grid: "lg:grid-cols-2",
    sizes: "(min-width: 64rem) 45vw, (min-width: 48rem) 30vw, 45vw",
  },
  3: {
    grid: "lg:grid-cols-3",
    sizes: "(min-width: 48rem) 30vw, 45vw",
  },
  4: {
    grid: "lg:grid-cols-4",
    sizes: "(min-width: 64rem) 22vw, (min-width: 48rem) 30vw, 45vw",
  },
};

type ProductGridProps = {
  products: Product[];
  /** For the shop: a grid that starts at the left, with this many
   *  products per row on big screens. Leave it out for the home page's
   *  centered rows. */
  columns?: Columns;
};

/**
 * Products in rows: two across on phones.
 * - Home page: four from 48rem, and rows are centered, so a short last
 *   row (or just two products) sits in the middle.
 * - Shop: three from 48rem, then the chosen number from 64rem. Rows start
 *   at the left, like any shop grid.
 */
export function ProductGrid({ products, columns }: ProductGridProps) {
  if (columns) {
    const layout = shopLayouts[columns];
    return (
      <ul
        className={`grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 ${layout.grid}`}
      >
        {products.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} sizes={layout.sizes} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-10 md:gap-x-6">
      {products.map((product) => (
        <li
          key={product.slug}
          className="w-[calc((100%-1rem)/2)] md:w-[calc((100%-4.5rem)/4)]"
        >
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
