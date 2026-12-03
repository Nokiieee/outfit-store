import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCategoryIndex, products } from "@/lib/products";

/**
 * One tile per category, right under the hero. A category with products
 * shows its first product and links to the category page. An empty one
 * says "Coming soon" and isn't a link.
 */
export function CategoryTiles() {
  const categories = getCategoryIndex();

  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="shell pt-6 md:pt-8"
    >
      <h2 id="categories-title" className="sr-only">
        Shop by category
      </h2>
      <ul className="grid gap-4 sm:grid-cols-3 md:gap-6">
        {categories.map((category) => {
          const cover = products.find((p) => p.category === category.slug);

          return (
            <li key={category.slug}>
              {category.count > 0 && cover ? (
                <Link
                  href={category.href}
                  className="group relative flex h-56 overflow-hidden rounded-lg bg-brand p-5 sm:aspect-[6/5] sm:h-auto md:p-6"
                >
                  <div className="lifted absolute -top-[6%] -right-[4%] aspect-[1.08] w-[46%] rotate-6 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 sm:-top-[10%] sm:-right-[6%] sm:w-[64%]">
                    <Image
                      src={cover.cutout}
                      alt=""
                      fill
                      sizes="(min-width: 40rem) 28vw, 70vw"
                      className="object-contain"
                    />
                  </div>
                  <span className="relative mt-auto flex w-full items-end justify-between gap-4">
                    <span>
                      <span className="block text-xl font-semibold">
                        {category.name}
                      </span>
                      <span className="mt-0.5 block text-sm">
                        {category.count}{" "}
                        {category.count === 1 ? "product" : "products"}
                      </span>
                    </span>
                    <ArrowRight aria-hidden="true" className="mb-1 size-5" />
                  </span>
                </Link>
              ) : (
                <div className="flex h-28 flex-col justify-between rounded-lg bg-tile p-5 sm:aspect-[6/5] sm:h-auto md:p-6">
                  <span className="self-start rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft">
                    Coming soon
                  </span>
                  <span className="text-xl font-semibold text-ink-soft">
                    {category.name}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
