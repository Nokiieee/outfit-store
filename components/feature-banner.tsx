import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

/**
 * The second banner: a big headline on the left, and one shirt on a
 * Wearly-blue panel that runs off the right edge of the page.
 */
export function FeatureBanner({ product }: { product: Product }) {
  return (
    <section aria-labelledby="feature-title" className="overflow-hidden bg-mist">
      <div className="shell grid items-center lg:grid-cols-12 lg:gap-x-10">
        <div className="py-14 lg:col-span-5 lg:py-24">
          <p className="eyebrow">The collection</p>
          <h2
            id="feature-title"
            className="mt-5 text-[2.5rem] leading-[0.95] font-extrabold tracking-[-0.03em] text-balance uppercase md:text-[3.5rem] xl:text-[4rem]"
          >
            Not a bug. It’s a feature.
          </h2>
          <p className="mt-5 max-w-[34ch] leading-7 text-ink-soft">
            Two jokes on file so far, with hoodies and caps on the way.
          </p>
          <Link href="/shop" className="btn btn-outline mt-8">
            Explore the collection
          </Link>
        </div>

        {/* Decorative: this shirt is listed, with its name, above. */}
        <div
          aria-hidden="true"
          className="relative h-[20rem] sm:h-[26rem] lg:col-span-7 lg:h-[34rem]"
        >
          <div className="absolute -inset-x-5 inset-y-0 bg-brand md:-inset-x-10 lg:right-[-50vw] lg:left-0" />
          <div className="lifted absolute top-1/2 left-1/2 aspect-[1.07] w-[min(78%,30rem)] -translate-1/2 -rotate-[8deg]">
            <Image
              src={product.cutout}
              alt=""
              fill
              sizes="(min-width: 64rem) 30rem, 78vw"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
