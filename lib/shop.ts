// The shop's filter, sort, columns and page options. They live in the page
// address (/shop?color=black&sort=name), so a refresh, the Back button or
// a shared link keeps them. Everything here is plain functions: the pages
// read the address, and these work out what to show.

import type { Product } from "./products";

/** How many products fit on one page. Set it to 1 to see the page
 *  numbers with only a few products. */
export const PAGE_SIZE = 12;

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "name", label: "Name, A to Z" },
  { value: "price-low", label: "Price, low to high" },
  { value: "price-high", label: "Price, high to low" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

/** Products per row on big screens. Phones always show two. */
export const columnOptions = [2, 3, 4] as const;

export type Columns = (typeof columnOptions)[number];

export type ShopQuery = {
  /** A color in lowercase ("black"), or null for every color. */
  color: string | null;
  sort: SortValue;
  columns: Columns;
  page: number;
};

const defaults: ShopQuery = {
  color: null,
  sort: "featured",
  columns: 4,
  page: 1,
};

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * Reads the shop options from the page address. Anything missing or
 * unknown falls back to the default, so a mistyped link still shows a page.
 */
export function parseShopQuery(params: SearchParams): ShopQuery {
  const color = first(params.color)?.trim().toLowerCase();
  const sort = sortOptions.find((o) => o.value === first(params.sort));
  const columns = columnOptions.find((c) => String(c) === first(params.cols));
  const page = Math.floor(Number(first(params.page)));

  return {
    color: color || defaults.color,
    sort: sort?.value ?? defaults.sort,
    columns: columns ?? defaults.columns,
    page: page > 1 ? page : defaults.page,
  };
}

/**
 * Builds a shop address with some options changed. A new filter or sort
 * starts again from page 1. Default values are left out, so the plain page
 * stays plain: /shop, not /shop?sort=featured&cols=4.
 */
export function shopHref(
  basePath: string,
  query: ShopQuery,
  changes: Partial<ShopQuery> = {},
): string {
  const next = { ...query, page: 1, ...changes };
  const params = new URLSearchParams();
  if (next.color) params.set("color", next.color);
  if (next.sort !== defaults.sort) params.set("sort", next.sort);
  if (next.columns !== defaults.columns) params.set("cols", String(next.columns));
  if (next.page > 1) params.set("page", String(next.page));
  const search = params.toString();
  return search ? `${basePath}?${search}` : basePath;
}

const compare: Record<SortValue, ((a: Product, b: Product) => number) | null> =
  {
    // "Featured" is the order of the list in lib/products.ts.
    featured: null,
    name: (a, b) => a.name.localeCompare(b.name),
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
  };

export type ShopResults = {
  /** The products on this page. */
  items: Product[];
  /** How many products match, across all pages. */
  total: number;
  page: number;
  pageCount: number;
};

/** Filters, sorts and cuts out one page of products. */
export function getShopResults(pool: Product[], query: ShopQuery): ShopResults {
  const matching = pool.filter(
    (p) => query.color === null || p.color.toLowerCase() === query.color,
  );
  const sorter = compare[query.sort];
  const sorted = sorter ? [...matching].sort(sorter) : matching;
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  // A page number past the end (?page=9) shows the last page.
  const page = Math.min(query.page, pageCount);

  return {
    items: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: sorted.length,
    page,
    pageCount,
  };
}

export type ColorOption = { value: string; name: string; swatch: string };

/** The colors found in some products, each once, for the Color filter. */
export function getColorOptions(pool: Product[]): ColorOption[] {
  const colors = new Map<string, ColorOption>();
  for (const p of pool) {
    const value = p.color.toLowerCase();
    if (!colors.has(value)) {
      colors.set(value, { value, name: p.color, swatch: p.swatch });
    }
  }
  return [...colors.values()];
}
