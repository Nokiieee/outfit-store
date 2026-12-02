"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { CategoryIndex } from "./category-index";

/**
 * The category list, with the current page highlighted. Reading the URL
 * needs the browser, so this part is a Client Component. Always wrap it
 * in <Suspense> with a plain <CategoryIndex> as the fallback.
 */
export function ActiveCategoryIndex(
  props: Omit<ComponentProps<typeof CategoryIndex>, "activePath">,
) {
  const pathname = usePathname();
  return <CategoryIndex {...props} activePath={pathname} />;
}
