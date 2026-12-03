import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBanner } from "@/components/shop-banner";
import { ShopResults, ShopResultsSkeleton } from "@/components/shop-results";
import { products } from "@/lib/products";
import { parseShopQuery } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop",
  description: "Every Wearly product: clothes printed with programmer in-jokes.",
};

// The banner is the same for everyone, so it's built ahead of time and
// shows at once. The list depends on the page address (filters, sort,
// page number), which is only known when someone visits, so it waits
// behind <Suspense>.
export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <>
      <ShopBanner
        title="Shop"
        crumbs={[{ name: "Home", href: "/" }, { name: "Shop" }]}
        products={products.slice(0, 2)}
      />
      <div className="shell pt-8 pb-20 md:pt-10 md:pb-28">
        <Suspense fallback={<ShopResultsSkeleton />}>
          {searchParams.then((params) => (
            <ShopResults
              basePath="/shop"
              category={null}
              pool={products}
              query={parseShopQuery(params)}
            />
          ))}
        </Suspense>
      </div>
    </>
  );
}
