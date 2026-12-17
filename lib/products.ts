// The whole catalog lives here. To add a product, put its photo and a
// cut-out copy (background removed) in public/products/<category>/ and
// add one entry to `products` below. Newest first: the top of the list is
// what the home page shows as new arrivals, and the shop's "Featured" order.
// Sizes come from the product's kind (see `kindDetails` below), and every
// size is always available: stock isn't tracked.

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
   *  T-shirts are $28, hoodies $48, caps $24. */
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
  // Drop 3: a t-shirt, a hoodie and a cap come first, so the home page's
  // four new arrivals show a mix of kinds and colors.
  {
    slug: "dark-mode-only-tee",
    name: "Dark Mode Only T-shirt",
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
    name: "Commit Daily T-shirt",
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
    name: "Localhost T-shirt",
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
  // Drop 1: the first two t-shirts.
  {
    slug: "hello-world-tee",
    name: "Hello World T-shirt",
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
    name: "It’s a Feature T-shirt",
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

/** The category a product belongs to. Every category slug is in
 *  `categories`, so this always finds one. */
export function getCategory(slug: CategorySlug): Category {
  const category = findCategory(slug);
  if (!category) throw new Error(`No category with the slug "${slug}"`);
  return category;
}

/** Finds a product by its slug, or undefined if there's none (for
 *  example when someone types /products/socks). */
export function findProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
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

/** A size as shown next to a product: "Size M", or "One size" for caps. */
export function sizeLabel(size: string): string {
  return size === "One size" ? size : `Size ${size}`;
}

export type CategoryIndexEntry = Category & {
  count: number;
  href: string;
};

/** What every product of one kind shares, for its product page. The
 *  details are made up but realistic: Wearly is a portfolio project. */
export type KindDetails = {
  /** The sizes to pick from, smallest first. Caps have just one. */
  sizes: string[];
  /** One sentence about this product, built from its color and print. */
  summary: (product: Product) => string;
  /** Short facts for the "Details" section: fabric, build, care. */
  details: string[];
  /** The advice at the top of the "Size & fit" section. */
  fit: string;
  /** Flat garment measurements in cm for each size, in the same order as
   *  `sizes`. Left out for one-size products. */
  measurements?: { chest: number; length: number }[];
};

const CLOTHING_SIZES = ["S", "M", "L", "XL", "XXL"];

export const kindDetails: Record<CategorySlug, KindDetails> = {
  "t-shirts": {
    sizes: CLOTHING_SIZES,
    summary: (p) =>
      `A ${p.color.toLowerCase()} t-shirt with “${p.print}” printed on the chest.`,
    details: [
      "Heavyweight 100% cotton, 220 gsm",
      "Relaxed fit with dropped shoulders",
      "Screen-printed, so the print doesn’t crack",
      "Machine wash cold, inside out",
    ],
    fit: "Relaxed and a little boxy. Take your usual size, or one size up for a looser look.",
    measurements: [
      { chest: 52, length: 70 },
      { chest: 55, length: 72 },
      { chest: 58, length: 74 },
      { chest: 61, length: 76 },
      { chest: 64, length: 78 },
    ],
  },
  hoodies: {
    sizes: CLOTHING_SIZES,
    summary: (p) =>
      `A ${p.color.toLowerCase()} hoodie with “${p.print}” printed on the chest.`,
    details: [
      "Brushed cotton-blend fleece, 380 gsm",
      "Drawstring hood and a front pocket",
      "Screen-printed, so the print doesn’t crack",
      "Machine wash cold, inside out",
    ],
    fit: "Roomy, with space to layer underneath. Take your usual size.",
    measurements: [
      { chest: 58, length: 68 },
      { chest: 61, length: 70 },
      { chest: 64, length: 72 },
      { chest: 67, length: 74 },
      { chest: 70, length: 76 },
    ],
  },
  caps: {
    sizes: ["One size"],
    summary: (p) =>
      `A ${p.color.toLowerCase()} cap with the ${p.print} on the front.`,
    details: [
      "Washed cotton twill",
      "Six panels with a curved brim",
      "Embroidered logo",
      "Spot clean only",
    ],
    fit: "One size fits most. The strap at the back adjusts to fit heads from 54 to 60 cm around.",
  },
};

/** Products to suggest under a product: others of the same kind first,
 *  then other kinds, newest first, `count` in all. */
export function getRelatedProducts(product: Product, count = 4): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  return [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ].slice(0, count);
}

/** Every category with how many products it has, for menus and indexes. */
export function getCategoryIndex(): CategoryIndexEntry[] {
  return categories.map((category) => ({
    ...category,
    count: products.filter((p) => p.category === category.slug).length,
    href: `/shop/${category.slug}`,
  }));
}
