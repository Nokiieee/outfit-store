"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { NavLinks } from "./nav-links";

/**
 * The menu links, with the current page underlined. Reading the URL needs
 * the browser, so this part is a Client Component. Always wrap it in
 * <Suspense> with a plain <NavLinks> as the fallback.
 */
export function ActiveNavLinks(
  props: Omit<ComponentProps<typeof NavLinks>, "activePath">,
) {
  const pathname = usePathname();
  return <NavLinks {...props} activePath={pathname} />;
}
