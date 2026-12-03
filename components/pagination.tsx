import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { shopHref, type ShopQuery } from "@/lib/shop";

type PaginationProps = {
  basePath: string;
  query: ShopQuery;
  page: number;
  pageCount: number;
};

/**
 * The page numbers under the grid: ← 1 2 3 →. Hidden while everything
 * fits on one page. With many pages this would need "…" gaps, but the
 * shop is far from that.
 */
export function Pagination({ basePath, query, page, pageCount }: PaginationProps) {
  if (pageCount <= 1) return null;

  // "#results" brings the top of the list back into view on the new page.
  const href = (n: number) => `${shopHref(basePath, query, { page: n })}#results`;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pages"
      className="mt-14 flex items-center justify-center gap-1 md:mt-16"
    >
      {page > 1 ? (
        <Link href={href(page - 1)} prefetch={true} className="icon-btn">
          <ArrowLeft aria-hidden="true" className="size-4.5" />
          <span className="sr-only">Previous page</span>
        </Link>
      ) : null}
      <ol className="flex items-center gap-1">
        {pages.map((n) => (
          <li key={n}>
            <Link
              href={href(n)}
              prefetch={true}
              aria-current={n === page ? "page" : undefined}
              className="flex size-10 items-center justify-center rounded-full text-sm font-medium tabular-nums transition-colors hover:bg-ink/6 aria-[current=page]:bg-ink aria-[current=page]:text-white"
            >
              <span className="sr-only">Page </span>
              {n}
            </Link>
          </li>
        ))}
      </ol>
      {page < pageCount ? (
        <Link href={href(page + 1)} prefetch={true} className="icon-btn">
          <ArrowRight aria-hidden="true" className="size-4.5" />
          <span className="sr-only">Next page</span>
        </Link>
      ) : null}
    </nav>
  );
}
