import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBanner } from "@/components/shop-banner";
import { ShopResults, ShopResultsSkeleton } from "@/components/shop-results";
import { getProduct, products } from "@/lib/products";
import { parseShopQuery } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Shop",
  description: "Every Wearly product: t-shirts, hoodies and caps for people who write code.",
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
        // A dark hoodie in front of the white t-shirt: one from each of two
        // categories, so the banner shows the range.
        products={[
          getProduct("fully-responsive-hoodie"),
          getProduct("its-a-feature-tee"),
        ]}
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
