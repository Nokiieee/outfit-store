import { getCategoryIndex } from "./products";

export type NavItem = {
  name: string;
  href: string;
  /** A category with no products yet: shown, but not a link. */
  soon?: boolean;
};

/** The categories as menu items, for the footer. */
export function getCategoryNav(): NavItem[] {
  return getCategoryIndex().map((category) => ({
    name: category.name,
    href: category.href,
    soon: category.count === 0,
  }));
}

/** The main menu: Home, Shop, then every category. */
export function getMainNav(): NavItem[] {
  return [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    ...getCategoryNav(),
  ];
}
