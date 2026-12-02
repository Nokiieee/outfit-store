// The whole catalog lives here. To add a product, put its image in
// public/products/<category>/ and add one entry to `products` below.
// Prices, sizes and stock aren't decided yet, so they aren't fields yet.

export type CategorySlug = "t-shirts" | "hoodies" | "caps";

export type Category = {
  slug: CategorySlug;
  name: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  /** The joke printed on the garment, as it reads on the print. */
  print: string;
  color: string;
  /** Path inside /public, starting with a slash. */
  image: string;
};

export const categories: Category[] = [
  { slug: "t-shirts", name: "T-shirts" },
  { slug: "hoodies", name: "Hoodies" },
  { slug: "caps", name: "Caps" },
];

export const products: Product[] = [
  {
    slug: "hello-world-tee",
    name: "Hello World Tee",
    category: "t-shirts",
    print: "Hello World",
    color: "Black",
    image: "/products/t-shirts/black-tshirt-hello-world.png",
  },
  {
    slug: "its-a-feature-tee",
    name: "It’s a Feature Tee",
    category: "t-shirts",
    print: "It’s a feature",
    color: "White",
    image: "/products/t-shirts/white-tshirt-its-a-feature.png",
  },
];

export type CategoryIndexEntry = Category & {
  count: number;
  href: string;
};

/** Every category with how many products it has, for menus and indexes. */
export function getCategoryIndex(): CategoryIndexEntry[] {
  return categories.map((category) => ({
    ...category,
    count: products.filter((p) => p.category === category.slug).length,
    href: `/shop/${category.slug}`,
  }));
}
