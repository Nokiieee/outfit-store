"use client";

import { Minus, Plus } from "lucide-react";
import { useFormStatus } from "react-dom";
import { removeFromCart, setQuantity } from "@/app/(store)/cart/actions";

type LineProps = {
  slug: string;
  size: string;
  /** For screen readers: "Ctrl+Z Hoodie, size M". */
  label: string;
};

/**
 * − 2 + for one cart line. Each button sends the new quantity to the
 * server, which saves it and redraws the cart. While it's saving, the
 * buttons are off and the number fades, so a fast double-click can't go
 * wrong. − stops at 1 (Remove is for taking it out), + stops at `max`.
 */
export function QuantityStepper({
  slug,
  size,
  label,
  quantity,
  max,
}: LineProps & { quantity: number; max: number }) {
  return (
    <form action={setQuantity}>
      <input type="hidden" name="product" value={slug} />
      <input type="hidden" name="size" value={size} />
      <StepperButtons label={label} quantity={quantity} max={max} />
    </form>
  );
}

function StepperButtons({
  label,
  quantity,
  max,
}: {
  label: string;
  quantity: number;
  max: number;
}) {
  // `pending` is true while this form is being sent.
  const { pending } = useFormStatus();
  const step =
    "grid size-10 place-items-center transition-colors duration-150 hover:bg-mist disabled:cursor-not-allowed disabled:text-ink/30 disabled:hover:bg-transparent motion-reduce:transition-none";

  return (
    <div
      role="group"
      aria-label={`Quantity of ${label}`}
      className="inline-flex items-center rounded-[0.125rem] border border-line"
    >
      <button
        type="submit"
        name="quantity"
        value={quantity - 1}
        disabled={pending || quantity <= 1}
        className={step}
      >
        <Minus aria-hidden="true" className="size-4" strokeWidth={1.75} />
        <span className="sr-only">One fewer</span>
      </button>
      <span
        aria-live="polite"
        className={`w-8 text-center text-sm font-semibold tabular-nums ${pending ? "opacity-40" : ""}`}
      >
        {quantity}
      </span>
      <button
        type="submit"
        name="quantity"
        value={quantity + 1}
        disabled={pending || quantity >= max}
        className={step}
      >
        <Plus aria-hidden="true" className="size-4" strokeWidth={1.75} />
        <span className="sr-only">One more</span>
      </button>
    </div>
  );
}

/** Takes the whole line out of the cart. */
export function RemoveButton({ slug, size, label }: LineProps) {
  return (
    <form action={removeFromCart}>
      <input type="hidden" name="product" value={slug} />
      <input type="hidden" name="size" value={size} />
      <RemoveSubmit label={label} />
    </form>
  );
}

function RemoveSubmit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="text-sm text-ink-soft underline underline-offset-4 hover:text-ink disabled:cursor-wait disabled:no-underline"
    >
      {pending ? "Removing…" : "Remove"}
      <span className="sr-only">{` ${label}`}</span>
    </button>
  );
}
