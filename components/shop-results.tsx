import Link from "next/link";
import type { Category, Product } from "@/lib/products";
import {
  getColorOptions,
  getShopResults,
  shopHref,
  type ShopQuery,
} from "@/lib/shop";
import { Pagination } from "./pagination";
import { ProductGrid } from "./product-grid";
import { ShopToolbar } from "./shop-toolbar";

type ShopResultsProps = {
  /** "/shop", or "/shop/t-shirts" on a category page. */
  basePath: string;
  /** The category being shown, or null for every product. */
  category: Category | null;
  /** The products to choose from: all of them, or one category's. */
  pool: Product[];
  /** The options read from the page address. */
  query: ShopQuery;
};

/** The filter bar, the products that match, and the page numbers. */
export function ShopResults({ basePath, category, pool, query }: ShopResultsProps) {
  const results = getShopResults(pool, query);

  return (
    <div id="results" className="scroll-mt-4">
      <h2 className="sr-only">Products</h2>
      <ShopToolbar
        basePath={basePath}
        category={category}
        colors={getColorOptions(pool)}
        query={query}
        total={results.total}
      />

      <div className="mt-6 md:mt-8">
        {results.total > 0 ? (
          <ProductGrid products={results.items} columns={query.columns} />
        ) : (
          <div className="rounded-lg bg-tile px-6 py-16 text-center">
            <p className="text-xl font-bold">No products match these filters</p>
            <p className="mt-2 text-ink-soft">
              Try another color, or clear the filters to see everything.
            </p>
            <Link
              href={shopHref(basePath, query, { color: null })}
              prefetch={true}
              scroll={false}
              className="btn btn-outline mt-7"
            >
              Clear filters
            </Link>
          </div>
        )}
      </div>

      <Pagination
        basePath={basePath}
        query={query}
        page={results.page}
        pageCount={results.pageCount}
      />
    </div>
  );
}

/**
 * What shows for a moment while the list loads: a bar and pale tiles the
 * same size as the real ones, so nothing jumps when the products arrive.
 */
export function ShopResultsSkeleton() {
  return (
    <div>
      <p role="status" className="sr-only">
        Loading products
      </p>
      <div aria-hidden="true">
        <div className="flex h-10 items-center gap-6">
          <div className="h-4 w-44 rounded-sm bg-tile" />
          <div className="ml-auto h-4 w-36 rounded-sm bg-tile" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 md:mt-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`aspect-[4/5] rounded-lg bg-tile ${i === 2 ? "max-md:hidden" : ""} ${i === 3 ? "max-lg:hidden" : ""}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
