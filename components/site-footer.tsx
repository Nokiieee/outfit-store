import { getCategoryNav } from "@/lib/navigation";
import { products } from "@/lib/products";
import { NavLinks } from "./nav-links";

/**
 * The bottom of every page: the wordmark, the categories, and an honest
 * note that this is a portfolio store.
 */
export function SiteFooter() {
  const categories = getCategoryNav();

  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <p className="text-[1.375rem] leading-none font-semibold tracking-[0.32em] uppercase">
            Wearly
          </p>
          <p className="mt-5 max-w-[34ch] text-sm leading-6 text-white/70">
            Clothes printed with programmer in-jokes.
          </p>
        </div>

        <nav aria-labelledby="footer-shop" className="md:col-span-3">
          <h2 id="footer-shop" className="text-sm font-semibold">
            Shop
          </h2>
          <div className="mt-4">
            <NavLinks items={categories} layout="footer" />
          </div>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold">About this store</h2>
          <p className="mt-4 max-w-[40ch] text-sm leading-6 text-white/70">
            Wearly is a portfolio project. Nothing here is for sale, and no
            real payments are taken.
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-xs text-white/60">
          <p>© 2026 Wearly</p>
          <p>
            {products.length} {products.length === 1 ? "product" : "products"}{" "}
            · {categories.length} categories
          </p>
        </div>
      </div>
    </footer>
  );
}
