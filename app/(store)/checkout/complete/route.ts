import { NextResponse, type NextRequest } from "next/server";
import { getUser } from "@/lib/auth";
import { removePaidLines } from "@/lib/cart";
import { getPaidOrder } from "@/lib/checkout";

/**
 * Where Stripe sends the shopper after they pay:
 * /checkout/complete?session_id=cs_test_…
 *
 * It asks Stripe whether that checkout was really paid, and by this
 * shopper. If so, it takes the paid lines out of their cart. Then it moves
 * on to the "Order confirmed" page. Emptying the cart here, before that
 * page is drawn, means the bag in the header already shows 0 there.
 *
 * This is a route handler (code that answers a request with no page of
 * its own), because a page can't change things while it's being drawn.
 */
export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id") ?? "";

  const user = await getUser();
  if (!user) return NextResponse.redirect(new URL("/sign-in", request.url));

  const order = await getPaidOrder(sessionId, user.id);
  if (order) await removePaidLines(user.id, order.lines);

  const confirmation = new URL("/checkout/success", request.url);
  confirmation.searchParams.set("session_id", sessionId);
  return NextResponse.redirect(confirmation, 303);
}
