import { Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { getCategoryIndex, type Category } from "@/lib/products";
import {
  columnOptions,
  shopHref,
  sortOptions,
  type ColorOption,
  type ShopQuery,
} from "@/lib/shop";
import { FilterMenu } from "./filter-menu";

type ShopToolbarProps = {
  /** "/shop", or "/shop/t-shirts" on a category page. */
  basePath: string;
  /** The category being shown, or null for every product. */
  category: Category | null;
  colors: ColorOption[];
  query: ShopQuery;
  /** How many products match the filters. */
  total: number;
};

/**
 * The bar above the product grid, like Guza's: filters on the left; the
 * count, sorting and products-per-row on the right. Every option is a
 * link to the same page with a different address, so it works like any
 * other link: Back undoes it, and it can be shared.
 */
export function ShopToolbar({
  basePath,
  category,
  colors,
  query,
  total,
}: ShopToolbarProps) {
  const color = colors.find((c) => c.value === query.color);
  const sort = sortOptions.find((o) => o.value === query.sort);
  const filtered = query.color !== null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <p className="flex items-center gap-1.5 text-sm text-ink-soft max-sm:hidden">
          Filter by
          {filtered ? (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
          ) : null}
        </p>

        <FilterMenu label="Category" value={category?.name ?? "All"}>
          <ul>
            <Option
              href={shopHref("/shop", query)}
              selected={category === null}
              scroll
            >
              All products
            </Option>
            {getCategoryIndex().map((c) =>
              c.count > 0 ? (
                <Option
                  key={c.slug}
                  href={shopHref(c.href, query)}
                  selected={c.slug === category?.slug}
                  scroll
                >
                  {c.name}
                </Option>
              ) : (
                <li
                  key={c.slug}
                  className="flex h-10 items-center gap-2 px-3 text-sm text-ink-soft"
                >
                  {c.name}
                  <span
                    aria-hidden="true"
                    className="rounded-full bg-mist px-2 py-0.5 text-[0.625rem] font-semibold tracking-wider uppercase"
                  >
                    Soon
                  </span>
                  <span className="sr-only"> (coming soon)</span>
                </li>
              ),
            )}
          </ul>
        </FilterMenu>

        <FilterMenu label="Color" value={color?.name}>
          <ul>
            <Option
              href={shopHref(basePath, query, { color: null })}
              selected={!filtered}
            >
              All colors
            </Option>
            {colors.map((c) => (
              <Option
                key={c.value}
                href={shopHref(basePath, query, { color: c.value })}
                selected={c.value === query.color}
              >
                <span
                  aria-hidden="true"
                  className="size-3.5 rounded-full border border-ink/25"
                  style={{ backgroundColor: c.swatch }}
                />
                {c.name}
              </Option>
            ))}
          </ul>
        </FilterMenu>

        {filtered ? (
          <Link
            href={shopHref(basePath, query, { color: null })}
            prefetch={true}
            scroll={false}
            className="flex h-10 items-center text-sm font-semibold underline decoration-1 hover:decoration-2"
          >
            Clear filters
          </Link>
        ) : null}
      </div>

      <div className="flex items-center gap-6">
        <p aria-live="polite" className="text-sm text-ink-soft tabular-nums">
          {total} {total === 1 ? "product" : "products"}
        </p>

        <FilterMenu label="Sort" value={sort?.label} align="end">
          <ul>
            {sortOptions.map((o) => (
              <Option
                key={o.value}
                href={shopHref(basePath, query, { sort: o.value })}
                selected={o.value === query.sort}
              >
                {o.label}
              </Option>
            ))}
          </ul>
        </FilterMenu>

        <div
          role="group"
          aria-label="Products per row"
          className="flex items-center gap-1 max-lg:hidden"
        >
          {columnOptions.map((n) => (
            <Link
              key={n}
              href={shopHref(basePath, query, { columns: n, page: query.page })}
              prefetch={true}
              scroll={false}
              aria-current={n === query.columns ? "true" : undefined}
              title={`${n} per row`}
              className="flex size-9 items-center justify-center rounded-sm border border-transparent text-ink-soft transition-colors hover:text-ink aria-[current=true]:border-ink aria-[current=true]:text-ink"
            >
              <ColumnsIcon count={n} />
              <span className="sr-only">{`${n} per row`}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

type OptionProps = {
  href: string;
  selected: boolean;
  /** Scroll to the top after picking: only for options that open another
   *  page (a category). Filters and sorting keep your place. */
  scroll?: boolean;
  children: ReactNode;
};

/** One choice in a drop-down, with a check mark when it's the current one. */
function Option({ href, selected, scroll = false, children }: OptionProps) {
  return (
    <li>
      <Link
        href={href}
        prefetch={true}
        scroll={scroll}
        aria-current={selected ? "true" : undefined}
        className="flex h-10 items-center gap-2.5 rounded-sm px-3 text-sm whitespace-nowrap hover:bg-mist aria-[current=true]:font-semibold"
      >
        {children}
        {selected ? (
          <Check aria-hidden="true" className="ml-auto size-4 pl-0.5" />
        ) : null}
      </Link>
    </li>
  );
}

/** Thin bars, one per column: the products-per-row buttons. */
function ColumnsIcon({ count }: { count: number }) {
  const gap = 1.5;
  const width = (12 - gap * (count - 1)) / count;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="currentColor"
      className="size-4"
    >
      {Array.from({ length: count }, (_, i) => (
        <rect
          key={i}
          x={2 + i * (width + gap)}
          y={2}
          width={width}
          height={12}
          rx={0.6}
        />
      ))}
    </svg>
  );
}
