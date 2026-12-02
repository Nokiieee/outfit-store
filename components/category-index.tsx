import Link from "next/link";
import type { CategoryIndexEntry } from "@/lib/products";

type Layout = "row" | "stacked" | "list";

type CategoryIndexProps = {
  items: CategoryIndexEntry[];
  /** The current URL path. Leave out when it isn't known yet. */
  activePath?: string | null;
  layout: Layout;
  onNavigate?: () => void;
};

const listClass: Record<Layout, string> = {
  row: "flex items-center gap-8",
  stacked: "flex flex-col",
  list: "flex flex-col",
};

const itemClass: Record<Layout, string> = {
  row: "text-[0.9375rem] leading-line",
  stacked:
    "flex h-band items-center justify-between text-[1.75rem] leading-none",
  list: "flex items-baseline justify-between text-[0.9375rem] leading-line",
};

// Counts are printed as two digits, like a line printer's numbered output.
function formatCount(count: number) {
  return String(count).padStart(2, "0");
}

/**
 * The category list with live product counts. A category with no products
 * yet isn't a link: it's marked "Soon" so nobody lands on an empty page.
 */
export function CategoryIndex({
  items,
  activePath,
  layout,
  onNavigate,
}: CategoryIndexProps) {
  const superscript = layout === "row";

  return (
    <ul className={listClass[layout]}>
      {items.map((item) => {
        const isActive =
          activePath != null &&
          (activePath === item.href || activePath.startsWith(`${item.href}/`));
        const label = (
          <span
            className={`uppercase ${
              layout === "stacked"
                ? "font-extrabold font-stretch-condensed tracking-[-0.01em]"
                : "font-semibold font-stretch-semi-condensed tracking-[0.04em]"
            } ${isActive ? "highlighted" : ""}`}
          >
            {item.name}
          </span>
        );
        const meta = (
          <span
            aria-hidden="true"
            className={`font-mono text-[0.6875rem] leading-none font-medium tracking-normal text-ink-soft tabular-nums ${
              superscript ? "relative -top-[0.45em] ml-1.5" : ""
            }`}
          >
            {item.count > 0 ? formatCount(item.count) : "SOON"}
          </span>
        );

        return (
          <li key={item.slug}>
            {item.count > 0 ? (
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={onNavigate}
                className={`overstrike ${itemClass[layout]} ${
                  superscript ? "inline-flex items-baseline" : ""
                } outline-offset-4`}
              >
                {label}
                {meta}
                <span className="sr-only">
                  {` (${item.count} ${item.count === 1 ? "product" : "products"})`}
                </span>
              </Link>
            ) : (
              <span
                className={`${itemClass[layout]} ${
                  superscript ? "inline-flex items-baseline" : ""
                } text-ink-soft`}
              >
                {label}
                {meta}
                <span className="sr-only"> (coming soon)</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
