import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/not-found-message";
import { StoreFrame } from "@/components/store-frame";

export const metadata: Metadata = { title: "Page not found" };

// Shown for addresses that don't exist at all, like /nope. Those aren't
// inside the (store) group, so this page adds the header and footer
// itself. (A store page that calls notFound() gets
// app/(store)/not-found.tsx instead, already inside the store's frame.)
export default function NotFound() {
  return (
    <StoreFrame>
      <NotFoundMessage />
    </StoreFrame>
  );
}
