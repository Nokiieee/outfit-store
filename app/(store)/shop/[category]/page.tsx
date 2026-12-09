import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ShopBanner } from "@/components/shop-banner";
import { ShopResults, ShopResultsSkeleton } from "@/components/shop-results";
import { categories, findCategory, products } from "@/lib/products";
import { parseShopQuery } from "@/lib/shop";

// One page per category: /shop/t-shirts, /shop/hoodies, /shop/caps.
// Listing them here lets Next.js build each one ahead of time.
export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[category]">): Promise<Metadata> {
  const category = findCategory((await params).category);
  if (!category) return {};
  return {
    title: category.name,
    description: `Wearly ${category.name.toLowerCase()} printed with programmer in-jokes.`,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps<"/shop/[category]">) {
  const category = findCategory((await params).category);
  // An address like /shop/socks gets the "page not found" page.
  if (!category) notFound();

  const pool = products.filter((p) => p.category === category.slug);
  const basePath = `/shop/${category.slug}`;

  return (
    <>
      <ShopBanner
        title={category.name}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Shop", href: "/shop" },
          { name: category.name },
        ]}
        products={pool.slice(0, 2)}
      />
      <div className="shell pt-8 pb-20 md:pt-10 md:pb-28">
        {pool.length > 0 ? (
          <Suspense fallback={<ShopResultsSkeleton />}>
            {searchParams.then((params) => (
              <ShopResults
                basePath={basePath}
                category={category}
                pool={pool}
                query={parseShopQuery(params)}
              />
            ))}
          </Suspense>
        ) : (
          <div className="mx-auto max-w-md py-6 text-center md:py-10">
            <h2 className="text-2xl font-bold tracking-[-0.01em]">
              {category.name} are coming soon
            </h2>
            <p className="mt-3 leading-7 text-ink-soft">
              There are no {category.name.toLowerCase()} in the store yet.
              Everything that’s ready is in the shop.
            </p>
            <Link href="/shop" className="btn btn-solid mt-8">
              Shop all products
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
