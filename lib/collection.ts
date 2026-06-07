export type LaptopCategory = "gaming" | "business" | "student" | "premium" | "all";

export type CollectionItem = {
  id: string;
  name: string;
  price: number;
  currency: "USD" | "PKR" | "INR";
  image: string;
  badge?: string;
  category?: LaptopCategory;
  description?: string;
};

export const LAPTOP_COLLECTION: CollectionItem[] = [
  {
    id: "c1",
    name: "Gamer Gaming Laptop V8",
    price: 792,
    currency: "USD",
    image: "/laptops/laptop-1.png",
    badge: "50% OFF",
    category: "gaming",
    description: "Powerful GPU, 16GB RAM — built for gaming marathons.",
  },
  {
    id: "c2",
    name: "Spectre x360",
    price: 1299,
    currency: "USD",
    image: "/laptops/laptop-2.png",
    badge: "Exclusive",
    category: "premium",
    description: "2-in-1 convertible with stunning OLED display.",
  },
  {
    id: "c3",
    name: "Massive Laptop Sale",
    price: 899,
    currency: "USD",
    image: "/laptops/laptop-3.png",
    badge: "45% OFF",
    category: "student",
    description: "Lightweight and affordable — perfect for everyday use.",
  },
  {
    id: "c4",
    name: "Super Sale Gaming Laptop",
    price: 1499,
    currency: "USD",
    image: "/laptops/laptop-4.png",
    badge: "65% OFF",
    category: "gaming",
    description: "RTX-powered beast for AAA titles and streaming.",
  },
  {
    id: "c5",
    name: "Dell Latitude 5470",
    price: 33750,
    currency: "PKR",
    image: "/laptops/laptop-5.png",
    badge: "25% OFF",
    category: "business",
    description: "Reliable business laptop with all-day battery life.",
  },
  {
    id: "c6",
    name: "Premium Laptop Sale",
    price: 649,
    currency: "USD",
    image: "/laptops/laptop-6.png",
    badge: "50% OFF",
    category: "premium",
    description: "Sleek aluminum body with premium build quality.",
  },
];

export const LAPTOP_CATEGORIES: { id: LaptopCategory; label: string }[] = [
  { id: "all", label: "All Laptops" },
  { id: "gaming", label: "Gaming" },
  { id: "business", label: "Business" },
  { id: "student", label: "Student" },
  { id: "premium", label: "Premium" },
];

export type LaptopCategoryCard = {
  id: LaptopCategory;
  title: string;
  count: string;
  description: string;
  image: string;
};

export function getLaptopRating(id: string): number {
  const seed = id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 4.4 + (seed % 6) / 10;
}

export const PRICE_RANGE_MIN = 400;
export const PRICE_RANGE_MAX = 2600;
export const PRICE_RANGE_DEFAULT: [number, number] = [400, 2600];

export function getComparableUsdPrice(item: CollectionItem): number {
  if (item.currency === "PKR") return Math.round(item.price / 280);
  if (item.currency === "INR") return Math.round(item.price / 83);
  return item.price;
}

export const TOP_RATED_LAPTOPS: CollectionItem[] = [
  {
    id: "t1",
    name: "Best in Show 2025 — PC Mag Pick",
    price: 1899,
    currency: "USD",
    image: "/top-rated/top-1.png",
    badge: "Top Rated",
  },
  {
    id: "t2",
    name: "HP EliteBook Series",
    price: 1099,
    currency: "USD",
    image: "/top-rated/top-2.png",
    badge: "Top Rated",
  },
  {
    id: "t3",
    name: "Lenovo ThinkPad Professional",
    price: 1299,
    currency: "USD",
    image: "/top-rated/top-3.png",
    badge: "Top Rated",
  },
  {
    id: "t4",
    name: "ASUS ProArt Studiobook",
    price: 2199,
    currency: "USD",
    image: "/top-rated/top-4.png",
    badge: "Best 2024",
  },
  {
    id: "t5",
    name: "Budget Top Pick — Under ₹35k",
    price: 35000,
    currency: "INR",
    image: "/top-rated/top-5.png",
    badge: "Top 5",
  },
  {
    id: "t6",
    name: "MacBook — Engadget Best of 2024",
    price: 1499,
    currency: "USD",
    image: "/top-rated/top-6.png",
    badge: "Editor's Choice",
  },
];

export const PREMIUM_LAPTOPS: CollectionItem[] = [
  {
    id: "p1",
    name: "CNN Best Tested 2024 Ultrabook",
    price: 1599,
    currency: "USD",
    image: "/premium-laptops/premium-1.png",
    badge: "Best Tested",
  },
  {
    id: "p2",
    name: "Lenovo Legion Gaming Pro",
    price: 1899,
    currency: "USD",
    image: "/premium-laptops/premium-2.png",
    badge: "Gaming",
  },
  {
    id: "p3",
    name: "Premium Ultrabook Trio",
    price: 1299,
    currency: "USD",
    image: "/premium-laptops/premium-3.png",
    badge: "Premium",
  },
  {
    id: "p4",
    name: "Award Showcase Collection",
    price: 999,
    currency: "USD",
    image: "/premium-laptops/premium-4.png",
    badge: "Top Pick",
  },
  {
    id: "p5",
    name: "InfinityEdge Pro Duo",
    price: 1499,
    currency: "USD",
    image: "/premium-laptops/premium-5.png",
    badge: "Luxury",
  },
  {
    id: "p6",
    name: "ASUS Copilot+ AI Collection",
    price: 1399,
    currency: "USD",
    image: "/premium-laptops/premium-6.png",
    badge: "AI Powered",
  },
  {
    id: "p7",
    name: "Lenovo ThinkPad Elite",
    price: 1699,
    currency: "USD",
    image: "/premium-laptops/premium-7.png",
    badge: "Business",
  },
  {
    id: "p8",
    name: "ASUS Zenbook Premium Edition",
    price: 1249,
    currency: "USD",
    image: "/premium-laptops/premium-8.png",
    badge: "Exclusive",
  },
];

export const GAMING_COLLECTION: CollectionItem[] = [
  {
    id: "g1",
    name: "Alienware Dual Gaming Setup",
    price: 2199,
    currency: "USD",
    image: "/gaming-laptops/game-1.png",
    badge: "Elite",
  },
  {
    id: "g2",
    name: "ASUS ROG Pro Gaming Station",
    price: 2499,
    currency: "USD",
    image: "/gaming-laptops/game-2.png",
    badge: "Pro",
  },
  {
    id: "g3",
    name: "HP OMEN — Intel Core Ultra 7",
    price: 1899,
    currency: "USD",
    image: "/gaming-laptops/game-3.png",
    badge: "RTX Ready",
  },
  {
    id: "g4",
    name: "Triple Screen Gaming Power",
    price: 1999,
    currency: "USD",
    image: "/gaming-laptops/game-4.png",
    badge: "Ultimate",
  },
  {
    id: "g5",
    name: "HP Pavilion Gaming Laptop",
    price: 1299,
    currency: "USD",
    image: "/gaming-laptops/game-5.png",
    badge: "Best Value",
  },
  {
    id: "g6",
    name: "HP OMEN RTX 4060 — i7 · 32GB · 1TB",
    price: 1799,
    currency: "USD",
    image: "/gaming-laptops/game-6.png",
    badge: "165Hz",
  },
  {
    id: "g7",
    name: "HP OMEN Genshin Edition",
    price: 1699,
    currency: "USD",
    image: "/gaming-laptops/game-7.png",
    badge: "Gaming",
  },
];

export const STUDENT_COLLECTION: CollectionItem[] = [
  {
    id: "st1",
    name: "Alienware Student Gaming Pro",
    price: 1299,
    currency: "USD",
    image: "/student-laptops/student-1.png",
    badge: "Campus Pick",
  },
  {
    id: "st2",
    name: "Velocity Red Performance",
    price: 899,
    currency: "USD",
    image: "/student-laptops/student-2.png",
    badge: "Best Value",
  },
  {
    id: "st3",
    name: "Creator Studio 15",
    price: 749,
    currency: "USD",
    image: "/student-laptops/student-3.png",
    badge: "For Projects",
  },
  {
    id: "st4",
    name: "Legion Study & Game",
    price: 1099,
    currency: "USD",
    image: "/student-laptops/student-4.png",
    badge: "RGB Pro",
  },
  {
    id: "st5",
    name: "Minimal Study Setup",
    price: 649,
    currency: "USD",
    image: "/student-laptops/student-5.png",
    badge: "Lightweight",
  },
  {
    id: "st6",
    name: "Danish Laptop Collection",
    price: 549,
    currency: "USD",
    image: "/student-laptops/student-6.png",
    badge: "Budget",
  },
  {
    id: "st7",
    name: "Surface Laptop Studio",
    price: 1399,
    currency: "USD",
    image: "/student-laptops/student-7.png",
    badge: "2-in-1",
  },
];

function withMeta(
  item: CollectionItem,
  category: LaptopCategory,
  description?: string
): CollectionItem {
  return {
    ...item,
    category: item.category ?? category,
    description:
      item.description ?? description ?? `${item.badge ?? "Premium"} laptop at LaptopHUB.`,
  };
}

function topRatedCategory(item: CollectionItem): LaptopCategory {
  const name = item.name.toLowerCase();
  if (name.includes("thinkpad") || name.includes("elitebook")) return "business";
  if (name.includes("budget") || name.includes("₹")) return "student";
  return "premium";
}

/** Every laptop image across all collections */
export const ALL_LAPTOPS: CollectionItem[] = [
  ...LAPTOP_COLLECTION,
  ...GAMING_COLLECTION.map((i) =>
    withMeta(i, "gaming", "High-performance gaming laptop with powerful graphics.")
  ),
  ...STUDENT_COLLECTION.map((i) =>
    withMeta(i, "student", "Perfect for students — portable and affordable.")
  ),
  ...PREMIUM_LAPTOPS.map((i) =>
    withMeta(
      i,
      i.badge === "Business"
        ? "business"
        : i.badge === "Gaming"
          ? "gaming"
          : "premium",
      "Premium build quality with stunning display."
    )
  ),
  ...TOP_RATED_LAPTOPS.map((i) =>
    withMeta(i, topRatedCategory(i), "Top rated by experts and customers.")
  ),
];

export function getLaptopsByCategory(category: LaptopCategory): CollectionItem[] {
  if (category === "all") return ALL_LAPTOPS;
  return ALL_LAPTOPS.filter((item) => item.category === category);
}

export const LAPTOP_CATEGORY_CARDS: LaptopCategoryCard[] = [
  {
    id: "all",
    title: "All Laptops",
    count: `${ALL_LAPTOPS.length} models`,
    description: "Browse every laptop — gaming, business, student & premium.",
    image: "/carousel/slide-2.png",
  },
  {
    id: "gaming",
    title: "Gaming Laptops",
    count: `${getLaptopsByCategory("gaming").length} models`,
    description: "RTX graphics, high refresh — built for serious gamers.",
    image: "/gaming-laptops/game-1.png",
  },
  {
    id: "business",
    title: "Business Laptops",
    count: `${getLaptopsByCategory("business").length} models`,
    description: "Reliable, secure, all-day battery for professionals.",
    image: "/premium-laptops/premium-7.png",
  },
  {
    id: "student",
    title: "Student Laptops",
    count: `${getLaptopsByCategory("student").length} models`,
    description: "Lightweight and affordable for campus life.",
    image: "/student-laptops/student-1.png",
  },
  {
    id: "premium",
    title: "Premium Laptops",
    count: `${getLaptopsByCategory("premium").length} models`,
    description: "Ultra-slim designs with stunning displays.",
    image: "/premium-laptops/premium-1.png",
  },
];

export type CatalogSubFilter = {
  id: string;
  label: string;
  icon: string;
};

export const CATALOG_HERO: Record<
  LaptopCategory,
  { badgeIcon: string; badge: string; prefix: string; highlight: string; suffix: string; subtitle: string }
> = {
  all: {
    badgeIcon: "💻",
    badge: "Full Catalog",
    prefix: "Our",
    highlight: "Laptop",
    suffix: "Collection",
    subtitle: "Browse every gaming, business, student and premium laptop in one place.",
  },
  gaming: {
    badgeIcon: "🎮",
    badge: "Power Performance",
    prefix: "Our",
    highlight: "Gaming",
    suffix: "Laptops",
    subtitle: "RTX graphics, high refresh rates and RGB — built for serious gamers.",
  },
  business: {
    badgeIcon: "💼",
    badge: "Pro Series",
    prefix: "Our",
    highlight: "Business",
    suffix: "Laptops",
    subtitle: "Reliable, secure machines with all-day battery for professionals.",
  },
  student: {
    badgeIcon: "🎓",
    badge: "Campus Ready",
    prefix: "Our",
    highlight: "Student",
    suffix: "Laptops",
    subtitle: "Lightweight, affordable laptops perfect for classes and projects.",
  },
  premium: {
    badgeIcon: "✨",
    badge: "Luxury Line",
    prefix: "Our",
    highlight: "Premium",
    suffix: "Laptops",
    subtitle: "Ultra-slim designs with stunning displays and premium build.",
  },
};

export const CATALOG_SUB_FILTERS: Record<
  Exclude<LaptopCategory, "all">,
  CatalogSubFilter[]
> = {
  gaming: [
    { id: "all", label: "All Gaming", icon: "🎮" },
    { id: "rtx", label: "RTX Series", icon: "⚡" },
    { id: "budget", label: "Budget", icon: "💰" },
    { id: "pro", label: "Pro", icon: "🏆" },
    { id: "elite", label: "Elite", icon: "👑" },
  ],
  business: [
    { id: "all", label: "All Business", icon: "💼" },
    { id: "thinkpad", label: "ThinkPad", icon: "🖥️" },
    { id: "elitebook", label: "EliteBook", icon: "📊" },
    { id: "latitude", label: "Latitude", icon: "🔒" },
    { id: "professional", label: "Professional", icon: "⭐" },
  ],
  student: [
    { id: "all", label: "All Student", icon: "🎓" },
    { id: "budget", label: "Budget", icon: "💰" },
    { id: "lightweight", label: "Lightweight", icon: "🪶" },
    { id: "2in1", label: "2-in-1", icon: "🔄" },
    { id: "creator", label: "Creator", icon: "🎨" },
  ],
  premium: [
    { id: "all", label: "All Premium", icon: "✨" },
    { id: "ultrabook", label: "Ultrabook", icon: "💎" },
    { id: "ai", label: "AI Powered", icon: "🤖" },
    { id: "luxury", label: "Luxury", icon: "👑" },
    { id: "exclusive", label: "Exclusive", icon: "🔥" },
  ],
};

export function matchesSubFilter(item: CollectionItem, subId: string): boolean {
  if (subId === "all") return true;
  const text = `${item.name} ${item.badge ?? ""} ${item.description ?? ""}`.toLowerCase();
  const usd = getComparableUsdPrice(item);

  const rules: Record<string, boolean> = {
    rtx: text.includes("rtx") || text.includes("omen") || text.includes("rog"),
    budget: usd < 1000,
    pro: text.includes("pro"),
    elite: text.includes("elite") || text.includes("alienware"),
    thinkpad: text.includes("thinkpad"),
    elitebook: text.includes("elitebook"),
    latitude: text.includes("latitude") || text.includes("dell"),
    professional: text.includes("professional") || text.includes("business"),
    lightweight: text.includes("light") || text.includes("minimal") || text.includes("zenbook"),
    "2in1": text.includes("2-in-1") || text.includes("x360") || text.includes("surface"),
    creator: text.includes("creator") || text.includes("studio"),
    ultrabook: text.includes("ultra") || text.includes("zenbook") || text.includes("spectre"),
    ai: text.includes("ai") || text.includes("copilot"),
    luxury: text.includes("luxury") || text.includes("infinity"),
    exclusive: text.includes("exclusive") || text.includes("premium"),
  };

  return rules[subId] ?? true;
}

export type PriceTier = "all" | "budget" | "premium";
export type SortOption = "top-rated" | "price-low" | "price-high";

export function formatPrice(item: CollectionItem): string {
  if (item.currency === "PKR") {
    return `Rs. ${item.price.toLocaleString()}/-`;
  }
  if (item.currency === "INR") {
    return `₹${item.price.toLocaleString()}`;
  }
  return `$${item.price.toLocaleString()}`;
}
