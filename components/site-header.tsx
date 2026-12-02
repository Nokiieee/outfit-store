import Link from "next/link";
import { Suspense } from "react";
import { getCategoryIndex } from "@/lib/products";
import { ActiveCategoryIndex } from "./active-category-index";
import { CategoryIndex } from "./category-index";
import { MobileMenu } from "./mobile-menu";

/**
 * The top of every page, printed as the job's first line: the wordmark,
 * the category index, and the cart. Exactly one green bar tall.
 */
export function SiteHeader() {
  const categories = getCategoryIndex();
  // The cart isn't built yet, so it is always empty for now.
  const cartCount = 0;

  return (
    <header className="relative flex h-band items-center justify-between gap-6 px-5 md:px-10">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:inset-y-0 focus:left-0 focus:z-20 focus:flex focus:items-center focus:bg-highlight focus:px-5 focus:text-sm focus:font-semibold md:focus:px-10"
      >
        Skip to content
      </a>

      <Link
        href="/"
        aria-label="Wearly home"
        className="text-[1.75rem] leading-none font-black tracking-[-0.01em] uppercase font-stretch-condensed md:text-[2rem]"
      >
        Wearly
      </Link>

      <div className="flex items-center gap-10">
        <nav aria-label="Categories" className="hidden md:block">
          <Suspense
            fallback={<CategoryIndex items={categories} layout="row" />}
          >
            <ActiveCategoryIndex items={categories} layout="row" />
          </Suspense>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="overstrike inline-flex h-11 items-center text-[0.9375rem] leading-line font-semibold tracking-[0.04em] uppercase font-stretch-semi-condensed"
          >
            <span className="inline-flex items-baseline">
              <span className={cartCount > 0 ? "highlighted" : undefined}>
                Cart
              </span>
              <span
                aria-hidden="true"
                className="relative -top-[0.45em] ml-1.5 font-mono text-[0.6875rem] leading-none font-medium tracking-normal text-ink-soft tabular-nums"
              >
                {String(cartCount).padStart(2, "0")}
              </span>
            </span>
            <span className="sr-only">{`, ${cartCount} items`}</span>
          </Link>

          <MobileMenu items={categories} />
        </div>
      </div>
    </header>
  );
}
