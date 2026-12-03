import Link from "next/link";
import type { NavItem } from "@/lib/navigation";

type Layout = "header" | "menu" | "footer";

type NavLinksProps = {
  items: NavItem[];
  /** The current URL path. Leave out when it isn't known yet. */
  activePath?: string | null;
  layout: Layout;
  onNavigate?: () => void;
};

const listClass: Record<Layout, string> = {
  header: "flex items-center gap-8",
  menu: "flex flex-col divide-y divide-line",
  footer: "flex flex-col gap-3",
};

const linkClass: Record<Layout, string> = {
  header:
    "text-sm font-medium decoration-2 hover:underline aria-[current=page]:underline",
  menu: "flex h-14 items-center text-lg font-semibold aria-[current=page]:underline decoration-2",
  footer: "text-sm text-white/70 hover:text-white",
};

const soonClass: Record<Layout, string> = {
  header: "text-sm font-medium text-ink-soft",
  menu: "flex h-14 items-center text-lg font-semibold text-ink-soft",
  footer: "text-sm text-white/55",
};

const tagClass: Record<Layout, string> = {
  header: "bg-white text-ink-soft",
  menu: "bg-mist text-ink-soft",
  footer: "bg-white/10 text-white/70",
};

/**
 * The link for the page you're on. When several match, the longest wins,
 * so /shop/t-shirts marks "T-shirts" and not "Shop" as well.
 */
function findActiveHref(items: NavItem[], path: string | null | undefined) {
  if (path == null) return null;
  let active: string | null = null;
  for (const { href, soon } of items) {
    if (soon) continue;
    const matches =
      href === "/"
        ? path === "/"
        : path === href || path.startsWith(`${href}/`);
    if (matches && (active === null || href.length > active.length)) {
      active = href;
    }
  }
  return active;
}

/**
 * A list of menu links. A category with no products yet isn't a link:
 * it gets a "Soon" tag, so nobody lands on an empty page.
 */
export function NavLinks({
  items,
  activePath,
  layout,
  onNavigate,
}: NavLinksProps) {
  const activeHref = findActiveHref(items, activePath);

  return (
    <ul className={listClass[layout]}>
      {items.map((item) => (
        <li key={item.href}>
          {item.soon ? (
            <span className={soonClass[layout]}>
              {item.name}
              <span
                aria-hidden="true"
                className={`ml-2 rounded-full px-2 py-0.5 text-[0.625rem] font-semibold tracking-wider uppercase ${tagClass[layout]}`}
              >
                Soon
              </span>
              <span className="sr-only"> (coming soon)</span>
            </span>
          ) : (
            <Link
              href={item.href}
              aria-current={item.href === activeHref ? "page" : undefined}
              onClick={onNavigate}
              className={linkClass[layout]}
            >
              {item.name}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
