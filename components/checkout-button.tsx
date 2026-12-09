"use client";

import { useActionState, useEffect } from "react";
import { startCheckout, type CheckoutState } from "@/app/(store)/checkout/actions";

const ready: CheckoutState = { error: null };

/**
 * The cart's Checkout button. The server action asks Stripe for a payment
 * page and sends the shopper there. While it works, the button says
 * "Going to checkout…". If Stripe can't be reached, a message shows under
 * it instead.
 */
export function CheckoutButton() {
  const [state, formAction, pending] = useActionState(startCheckout, ready);

  // Coming back from Stripe with the browser's Back button can show this
  // page straight from the browser's memory, frozen as it was when you
  // left ("Going to checkout…"). In that case, load it fresh instead.
  useEffect(() => {
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) window.location.reload();
    }
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return (
    <form action={formAction} className="mt-6">
      <button
        type="submit"
        disabled={pending}
        className="btn btn-solid w-full disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Going to checkout…" : "Checkout"}
      </button>
      {state.error ? (
        <p role="alert" className="mt-3 text-sm text-danger">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
