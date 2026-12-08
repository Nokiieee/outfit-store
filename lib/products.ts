// The whole catalog lives here. To add a product, put its photo and a
// cut-out copy (background removed) in public/products/<category>/ and
// add one entry to `products` below. Newest first: the top of the list is
// what the home page shows as new arrivals, and the shop's "Featured" order.
// Sizes and stock aren't decided yet, so they aren't fields yet.

export type CategorySlug = "t-shirts" | "hoodies" | "caps";

export type Category = {
  slug: CategorySlug;
  name: string;
  /** Optional photo for the category's tile on the home page. Path inside
   *  /public, starting with a slash. Make it 1600×840 (the desktop tile's
   *  shape) and keep the product inside the middle 860×580, because
   *  smaller screens crop the edges. Without a photo, the tile shows the
   *  category's first product cut out on blue. */
  image?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  /** What's printed on it: the joke as it reads, or the logo. */
  print: string;
  /** Price in US cents, the way Stripe counts money: 2800 is $28.00.
   *  Tees are $28, hoodies $48, caps $24. */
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
  { slug: "t-shirts", name: "T-shirts", image: "/categories/t-shirts.webp" },
  { slug: "hoodies", name: "Hoodies", image: "/categories/hoodies.webp" },
  { slug: "caps", name: "Caps", image: "/categories/caps.webp" },
];

export const products: Product[] = [
  // Drop 3: a tee, a hoodie and a cap come first, so the home page's
  // four new arrivals show a mix of kinds and colors.
  {
    slug: "dark-mode-only-tee",
    name: "Dark Mode Only Tee",
    category: "t-shirts",
    print: "Dark mode only",
    price: 2800,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/t-shirts/black-tshirt-dark-mode-only.png",
    cutout: "/products/t-shirts/black-tshirt-dark-mode-only-cutout.png",
  },
  {
    slug: "ctrl-z-hoodie",
    name: "Ctrl+Z Hoodie",
    category: "hoodies",
    print: "Ctrl+Z",
    price: 4800,
    color: "White",
    swatch: "#ffffff",
    image: "/products/hoodies/white-hoodie-ctrl-z.png",
    cutout: "/products/hoodies/white-hoodie-ctrl-z-cutout.png",
  },
  {
    slug: "octocat-cap",
    name: "Octocat Cap",
    category: "caps",
    print: "GitHub Octocat logo",
    price: 2400,
    color: "White",
    swatch: "#ffffff",
    image: "/products/caps/white-cap-octocat.png",
    cutout: "/products/caps/white-cap-octocat-cutout.png",
  },
  {
    slug: "commit-daily-tee",
    name: "Commit Daily Tee",
    category: "t-shirts",
    print: "Commit daily",
    price: 2800,
    color: "White",
    swatch: "#ffffff",
    image: "/products/t-shirts/white-tshirt-commit-daily.png",
    cutout: "/products/t-shirts/white-tshirt-commit-daily-cutout.png",
  },
  {
    slug: "git-commit-hoodie",
    name: "Git Commit Hoodie",
    category: "hoodies",
    print: "Git commit",
    price: 4800,
    color: "White",
    swatch: "#ffffff",
    image: "/products/hoodies/white-hoodie-git-commit.png",
    cutout: "/products/hoodies/white-hoodie-git-commit-cutout.png",
  },
  {
    slug: "postgresql-cap",
    name: "PostgreSQL Cap",
    category: "caps",
    print: "PostgreSQL elephant logo",
    price: 2400,
    color: "White",
    swatch: "#ffffff",
    image: "/products/caps/white-cap-postgresql.png",
    cutout: "/products/caps/white-cap-postgresql-cutout.png",
  },
  {
    slug: "localhost-tee",
    name: "Localhost Tee",
    category: "t-shirts",
    print: "Localhost",
    price: 2800,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/t-shirts/black-tshirt-localhost.png",
    cutout: "/products/t-shirts/black-tshirt-localhost-cutout.png",
  },
  // Drop 2: hoodies and caps.
  {
    slug: "fully-responsive-hoodie",
    name: "Fully Responsive Hoodie",
    category: "hoodies",
    print: "Fully responsive",
    price: 4800,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/hoodies/black-hoodie-fully-responsive.png",
    cutout: "/products/hoodies/black-hoodie-fully-responsive-cutout.png",
  },
  {
    slug: "git-push-hoodie",
    name: "Git Push Hoodie",
    category: "hoodies",
    print: "Git push",
    price: 4800,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/hoodies/black-hoodie-git-push.png",
    cutout: "/products/hoodies/black-hoodie-git-push-cutout.png",
  },
  {
    slug: "html5-cap",
    name: "HTML5 Cap",
    category: "caps",
    print: "HTML5 logo",
    price: 2400,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/caps/html-cap.png",
    cutout: "/products/caps/html-cap-cutout.png",
  },
  {
    slug: "javascript-cap",
    name: "JavaScript Cap",
    category: "caps",
    print: "JS logo",
    price: 2400,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/caps/js-cap.png",
    cutout: "/products/caps/js-cap-cutout.png",
  },
  {
    slug: "python-cap",
    name: "Python Cap",
    category: "caps",
    print: "Python logo",
    price: 2400,
    color: "Black",
    swatch: "#1a1a1a",
    image: "/products/caps/python-cap.png",
    cutout: "/products/caps/python-cap-cutout.png",
  },
  // Drop 1: the first two tees.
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
