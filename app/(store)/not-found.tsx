import { NotFoundMessage } from "@/components/not-found-message";

// Shown when a store page calls notFound(), like /products/socks. It
// appears inside the store's layout, which already has the header and
// footer, so it's only the message.
export default function StoreNotFound() {
  return <NotFoundMessage />;
}
