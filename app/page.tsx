import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryTiles } from "@/components/category-tiles";
import { FeatureBanner } from "@/components/feature-banner";
import { HomeHero } from "@/components/home-hero";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductGrid } from "@/components/product-grid";
import { StorePerks } from "@/components/store-perks";
import { getProduct, products } from "@/lib/products";

// The home page, top to bottom: the hero, the category tiles, new
// arrivals, a second banner, three store facts, and the newsletter.

// New arrivals: the first products in lib/products.ts (newest first). One
// row of four, like the reference; everything else is in the shop.
const NEW_ARRIVALS = 4;
export default function Home() {
  const itsAFeature = getProduct("its-a-feature-tee");

  return (
    <>
      <HomeHero back={itsAFeature} front={getProduct("hello-world-tee")} />

      <CategoryTiles />

      <section
        id="new-arrivals"
        aria-labelledby="new-arrivals-title"
        className="shell py-16 md:py-24"
      >
        <div className="text-center">
          <p className="eyebrow text-ink-soft">New arrivals</p>
          <h2
            id="new-arrivals-title"
            className="mt-3 text-[2rem] leading-tight font-bold tracking-[-0.02em] md:text-[2.75rem]"
          >
            Freshly deployed
          </h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-ink-soft">
            The newest pieces, printed and ready to wear.
          </p>
        </div>
        <div className="mt-10 md:mt-14">
          <ProductGrid products={products.slice(0, NEW_ARRIVALS)} />
        </div>
        <div className="mt-12 text-center md:mt-14">
          <Link href="/shop" className="btn btn-outline">
            Shop all products
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <FeatureBanner product={itsAFeature} />

      <StorePerks />

      <section aria-labelledby="newsletter-title" className="shell pb-16 md:pb-24">
        <div className="flex flex-col gap-6 rounded-xl bg-mist px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h2
              id="newsletter-title"
              className="text-xl font-bold tracking-[-0.01em] uppercase"
            >
              Join the newsletter
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Hear about new jokes and drops first.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
