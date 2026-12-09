import type { ReactNode } from "react";
import { StoreFrame } from "@/components/store-frame";

// The store's pages: home, shop and products. The brackets in
// "(store)" keep the folder name out of the address, so /shop is still
// /shop.
export default function StoreLayout({ children }: { children: ReactNode }) {
  return <StoreFrame>{children}</StoreFrame>;
}
