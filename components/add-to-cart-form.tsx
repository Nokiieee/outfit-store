"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { startTransition, useActionState, type ReactNode } from "react";
import { addToCart, type AddToCartState } from "@/app/(store)/cart/actions";
import { SizePicker } from "./size-picker";

type AddToCartFormProps = {
  slug: string;
  sizes: string[];
  /** Shown beside the button: the favorites heart. */
  aside: ReactNode;
};

const idle: AddToCartState = { status: "idle" };

/**
 * The product page's form, with the size picked from the address when
 * there is one: coming back from sign-in lands on
 * /products/ctrl-z-hoodie?size=M, so M is picked already.
 *
 * Reading the address only works once a real visitor asks for the page,
 * so this sits inside <Suspense>, with <AddToCartForm> (no size picked)
 * as the fallback that's built ahead of time.
 */
export function AddToCartFromAddress(props: AddToCartFormProps) {
  const fromAddress = useSearchParams().get("size");
  const size =
    fromAddress && props.sizes.includes(fromAddress) ? fromAddress : undefined;
  // A new size in the address starts a fresh form with it picked.
  return <AddToCartForm key={size ?? ""} {...props} initialSize={size} />;
}

/**
 * The sizes, "Add to cart", and the message under it. The server action
 * checks the size and sign-in again. Signed out, it goes to sign in first.
 */
export function AddToCartForm({
  slug,
  sizes,
  aside,
  initialSize,
}: AddToCartFormProps & { initialSize?: string }) {
  const [state, formAction, pending] = useActionState(addToCart, idle);

  return (
    <form
      // Before the page's JavaScript has loaded, the browser sends the
      // form to the action by itself.
      action={formAction}
      // Once it has loaded, this sends it instead. React empties a form
      // after its action finishes; sending it this way skips that, so
      // the picked size stays picked for adding another.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      aria-label="Add to cart"
      className="mt-8"
    >
      <input type="hidden" name="product" value={slug} />
      {/* One size only (caps): it's picked already. */}
      <SizePicker
        sizes={sizes}
        defaultSize={initialSize ?? (sizes.length === 1 ? sizes[0] : undefined)}
      />

      <div className="mt-8 flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="btn btn-solid flex-1 disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Adding…" : "Add to cart"}
        </button>
        {aside}
      </div>

      {/* Always in the page, so screen readers announce what appears in
          it. The space is kept, so the page doesn't jump. */}
      <p role="status" className="mt-3 flex min-h-6 items-center gap-2 text-sm">
        {state.status === "added" ? (
          <>
            <Check aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
            <span>
              Added to cart.
              {state.quantity > 1 ? ` You now have ${state.quantity} of these.` : ""}{" "}
              <Link
                href="/cart"
                className="font-semibold underline underline-offset-4 hover:no-underline"
              >
                View cart
              </Link>
            </span>
          </>
        ) : null}
        {state.status === "error" ? (
          <span className="text-danger">{state.message}</span>
        ) : null}
      </p>
    </form>
  );
}
