import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { Product } from "@/lib/products";

type HomeHeroProps = {
  /** The shirt behind, on the left. */
  back: Product;
  /** The shirt in front, lower and to the right. */
  front: Product;
};

/**
 * The opening section: the headline and two buttons on the left, and two
 * shirts in front of a Wearly-blue arch on the right. On phones the arch
 * moves under the text.
 */
export function HomeHero({ back, front }: HomeHeroProps) {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-mist">
      <div className="shell grid items-center lg:min-h-[40rem] lg:grid-cols-12 lg:gap-x-10">
        <div className="pt-10 pb-4 lg:col-span-5 lg:py-20">
          <p className="eyebrow">Made for developers</p>
          <h1
            id="hero-title"
            className="mt-5 text-[2.75rem] leading-[0.95] font-extrabold tracking-[-0.03em] text-balance uppercase sm:text-[3.5rem] lg:text-[4.25rem] xl:text-[4.75rem]"
          >
            Wear your stack.
          </h1>
          <p className="mt-6 max-w-[34ch] text-base leading-7 text-ink-soft md:text-lg md:leading-8">
            T-shirts, hoodies and caps for people who write code. Rep your
            language, your tools, your favorite commit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#new-arrivals" className="btn btn-solid">
              Shop new arrivals
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a href="#categories" className="btn btn-outline">
              Browse categories
            </a>
          </div>
        </div>

        {/* Decorative: the same shirts are listed, with names, further down. */}
        <div
          aria-hidden="true"
          className="relative h-[22rem] sm:h-[28rem] lg:col-span-7 lg:h-[40rem]"
        >
          <div className="absolute inset-x-[6%] top-[6%] bottom-0 rounded-t-full bg-brand lg:inset-x-[10%] lg:top-[10%]" />
          <div className="lifted absolute top-[12%] left-[0%] aspect-[1.08] w-[58%] -rotate-6 lg:top-[18%] lg:left-[4%] lg:w-[54%]">
            <Image
              src={back.cutout}
              alt=""
              fill
              sizes="(min-width: 64rem) 30vw, 58vw"
              loading="eager"
              className="object-contain"
            />
          </div>
          <div className="lifted absolute top-[34%] right-[0%] aspect-[1.08] w-[58%] rotate-3 lg:top-[36%] lg:right-[2%] lg:w-[54%]">
            <Image
              src={front.cutout}
              alt=""
              fill
              sizes="(min-width: 64rem) 30vw, 58vw"
              loading="eager"
              fetchPriority="high"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
