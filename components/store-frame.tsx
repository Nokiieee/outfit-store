import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** The header and footer around a store page. Used by the store's layout,
 *  and by app/not-found.tsx (addresses that don't exist), which sits
 *  outside the store group. */
export function StoreFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
