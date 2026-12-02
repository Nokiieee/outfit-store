import Link from "next/link";
import { getCategoryIndex, products } from "@/lib/products";
import { CategoryIndex } from "./category-index";

const headingClass =
  "flex h-band items-center text-[0.8125rem] leading-line font-semibold tracking-[0.06em] text-ink-soft uppercase font-stretch-semi-condensed";

/**
 * The end of every page. It starts below a fanfold perforation, on a new
 * page, so the green bars start over. Every block is exactly one bar
 * tall, so the content and the bars stay in step.
 */
export function SiteFooter() {
  const categories = getCategoryIndex();

  return (
    <footer className="flex flex-1 flex-col">
      <div className="page-break" aria-hidden="true" />
      <div className="bars flex-1 px-5 pt-band md:px-10">
        <div className="grid auto-rows-(--spacing-band) md:grid-flow-col md:grid-cols-12 md:grid-rows-2 md:gap-x-10">
          <Link
            href="/"
            aria-label="Wearly home"
            className="flex h-band items-center self-start text-[1.75rem] leading-none font-black tracking-[-0.01em] uppercase font-stretch-condensed md:col-span-6"
          >
            Wearly
          </Link>
          <p className="flex h-band max-w-[22ch] items-center text-[1.75rem] leading-[2.25rem] font-semibold tracking-[-0.01em] font-stretch-semi-condensed text-balance md:col-span-6">
            Clothes printed with programmer in-jokes.
          </p>

          <h2 id="footer-shop" className={`${headingClass} md:col-span-3`}>
            Shop
          </h2>
          <nav
            aria-labelledby="footer-shop"
            className="flex h-band flex-col justify-center md:col-span-3"
          >
            <CategoryIndex items={categories} layout="list" />
          </nav>

          <h2 className={`${headingClass} md:col-span-3`}>About this store</h2>
          <p className="flex h-band max-w-[38ch] items-center text-[0.9375rem] leading-line text-pretty md:col-span-3">
            Wearly is a portfolio project. Nothing here is for sale, and no
            real payments are taken.
          </p>
        </div>

        {/* The print job's tail line, built from the real catalog. */}
        <p className="footer-tail flex h-band flex-wrap items-center justify-between gap-x-6 font-mono text-[0.6875rem] leading-line font-medium tracking-[0.02em] text-ink-soft uppercase font-stretch-semi-condensed">
          <span>End of job · Wearly</span>
          <span className="tabular-nums">
            {String(products.length).padStart(2, "0")} items ·{" "}
            {String(categories.length).padStart(2, "0")} categories
          </span>
        </p>
      </div>
    </footer>
  );
}
