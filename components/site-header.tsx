import { Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getMainNav } from "@/lib/navigation";
import { ActiveNavLinks } from "./active-nav-links";
import { ComingSoonButton } from "./coming-soon-button";
import {
  HeaderAccount,
  HeaderAccountFallback,
  MenuAccountRows,
} from "./header-account";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

/**
 * The top of every page: the wordmark on the left, the menu in the middle
 * (from 64rem), and search, account and cart on the right. Its pale blue
 * runs straight into the hero below it.
 */
export function SiteHeader() {
  const nav = getMainNav();
  // The cart isn't built yet, so it is always empty for now.
  const cartCount = 0;

  return (
    <header className="relative z-20 bg-mist">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-5 focus:z-30 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <div className="shell grid h-20 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="Wearly home"
          className="justify-self-start text-[1.375rem] leading-none font-semibold tracking-[0.32em] uppercase"
        >
          Wearly
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <Suspense fallback={<NavLinks items={nav} layout="header" />}>
            <ActiveNavLinks items={nav} layout="header" />
          </Suspense>
        </nav>

        <div className="-mr-2.5 flex items-center justify-self-end">
          <ComingSoonButton label="Search" icon={Search} />
          {/* Phones show the account in the menu instead. */}
          <div className="max-sm:hidden">
            <Suspense fallback={<HeaderAccountFallback />}>
              <HeaderAccount />
            </Suspense>
          </div>
          <Link href="/cart" className="icon-btn relative">
            <ShoppingBag aria-hidden="true" className="size-5" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1 grid size-4 place-items-center rounded-full bg-ink text-[0.625rem] font-semibold text-white"
              >
                {cartCount}
              </span>
            )}
            <span className="sr-only">{`Cart, ${cartCount} items`}</span>
          </Link>
          <MobileMenu
            items={nav}
            account={
              <Suspense fallback={null}>
                <MenuAccountRows />
              </Suspense>
            }
          />
        </div>
      </div>
    </header>
  );
}
