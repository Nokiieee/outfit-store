/**
 * The size boxes on a product page. Each box is a real radio button, only
 * styled to look like a box: picking one un-picks the others, the arrow
 * keys move between them, and screen readers hear "Size, radio group".
 * The browser does all of that by itself, so no JavaScript is needed.
 *
 * Put it inside a <form>: the form keeps its boxes separate from those of
 * other product pages that stay open in the background, and it sends the
 * picked size as `name="size"`. `defaultSize` starts with that size picked
 * (the only size, for caps).
 */
export function SizePicker({
  sizes,
  defaultSize,
}: {
  sizes: string[];
  defaultSize?: string;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">Size</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {sizes.map((size) => (
          <label key={size} className="cursor-pointer">
            {/* Hidden from view, but still focusable and still the thing
                that's picked. The box after it shows its state. */}
            <input
              type="radio"
              name="size"
              value={size}
              required
              defaultChecked={size === defaultSize}
              className="peer sr-only"
            />
            <span className="flex h-11 min-w-14 items-center justify-center rounded-[0.125rem] border border-line px-4 text-sm font-medium transition-colors duration-150 ease-out peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink hover:border-ink motion-reduce:transition-none">
              {size}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
