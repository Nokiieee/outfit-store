import type { Product } from "@/lib/products";
import { ProductCard } from "./product-card";

/**
 * Products in rows: two across on phones, four from 48rem. Rows are
 * centered, so a short last row (or just two products) sits in the middle.
 */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-10 md:gap-x-6">
      {products.map((product) => (
        <li
          key={product.slug}
          className="w-[calc((100%-1rem)/2)] md:w-[calc((100%-4.5rem)/4)]"
        >
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
