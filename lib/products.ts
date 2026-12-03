// The whole catalog lives here. To add a product, put its photo and a
// cut-out copy (background removed) in public/products/<category>/ and
// add one entry to `products` below.
// Sizes and stock aren't decided yet, so they aren't fields yet.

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
  /** Price in US cents, the way Stripe counts money: 2800 is $28.00. */
  price: number;
  color: string;
  /** The color as CSS, for the little color dot on product cards. */
  swatch: string;
  /** The original photo. Path inside /public, starting with a slash. */
  image: string;
  /** The same photo with its background removed (transparent PNG), for
   *  showing the product on colored backgrounds. */
  cutout: string;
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
    price: 2800,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/t-shirts/black-tshirt-hello-world.png",
    cutout: "/products/t-shirts/black-tshirt-hello-world-cutout.png",
  },
  {
    slug: "its-a-feature-tee",
    name: "It’s a Feature Tee",
    category: "t-shirts",
    print: "It’s a feature",
    price: 2800,
    color: "White",
    swatch: "#ffffff",
    image: "/products/t-shirts/white-tshirt-its-a-feature.png",
    cutout: "/products/t-shirts/white-tshirt-its-a-feature-cutout.png",
  },
];

/** Finds a category by its slug, or undefined if there's none (for
 *  example when someone types /shop/socks). */
export function findCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/** Finds a product by its slug. Throws if it doesn't exist, so a typo
 *  fails the build instead of showing an empty spot. */
export function getProduct(slug: string): Product {
  const product = products.find((p) => p.slug === slug);
  if (!product) throw new Error(`No product with the slug "${slug}"`);
  return product;
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Turns a price in cents into dollars for display: 2800 → "$28.00". */
export function formatPrice(cents: number): string {
  return usd.format(cents / 100);
}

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
