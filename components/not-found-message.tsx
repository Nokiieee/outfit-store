import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** The "Page not found" message, shared by both not-found pages. */
export function NotFoundMessage() {
  return (
    <div className="shell flex flex-col items-center py-24 text-center md:py-32">
      <p className="eyebrow text-ink-soft">404</p>
      <h1 className="mt-3 text-[2rem] leading-tight font-bold tracking-[-0.02em] md:text-[2.75rem]">
        Page not found
      </h1>
      <p className="mt-3 max-w-[40ch] text-ink-soft">
        This page doesn’t exist. Maybe it was moved, or the address has a typo.
      </p>
      <Link href="/shop" className="btn btn-solid mt-8">
        Shop all products
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
