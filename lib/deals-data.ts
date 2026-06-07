export const DEAL_CATEGORIES = [
  { id: "gaming", label: "Gaming Laptops" },
  { id: "business", label: "Business Laptops" },
  { id: "student", label: "Student Laptops" },
  { id: "premium", label: "Premium Laptops" },
  { id: "workstation", label: "Workstation Laptops" },
  { id: "ultrabook", label: "Ultrabooks" },
  { id: "two-in-one", label: "2-in-1 Laptops" },
  { id: "budget", label: "Budget Laptops" },
  { id: "creator", label: "Creator Laptops" },
  { id: "ai-powered", label: "AI-Powered Laptops" },
  { id: "touchscreen", label: "Touchscreen Laptops" },
  { id: "rtx-gaming", label: "RTX Gaming Laptops" },
  { id: "macbook-alt", label: "MacBook Alternatives" },
  { id: "high-performance", label: "High Performance Laptops" },
  { id: "lightweight", label: "Lightweight Laptops" },
  { id: "professional", label: "Professional Series" },
  { id: "luxury", label: "Luxury Collection" },
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "best-sellers", label: "Best Sellers" },
  { id: "limited-edition", label: "Limited Edition" },
] as const;

export type DealCategoryId = (typeof DEAL_CATEGORIES)[number]["id"];

export type DealItem = {
  id: string;
  name: string;
  image: string;
  salePrice: number;
  originalPrice: number;
  discount: string;
  rating: number;
  categories: DealCategoryId[];
};

export const DEALS_OFFERS: DealItem[] = [
  {
    id: "do1",
    name: "HP OMEN RTX 4060 Gaming Deal",
    image: "/gaming-laptops/game-6.png",
    salePrice: 1599,
    originalPrice: 1999,
    discount: "20% OFF",
    rating: 4.9,
    categories: ["gaming", "rtx-gaming", "high-performance", "best-sellers"],
  },
  {
    id: "do2",
    name: "Lenovo Legion Pro Flash Sale",
    image: "/premium-laptops/premium-2.png",
    salePrice: 1649,
    originalPrice: 2099,
    discount: "21% OFF",
    rating: 4.8,
    categories: ["gaming", "premium", "rtx-gaming", "limited-edition"],
  },
  {
    id: "do3",
    name: "ThinkPad Elite Business Offer",
    image: "/premium-laptops/premium-7.png",
    salePrice: 1399,
    originalPrice: 1799,
    discount: "22% OFF",
    rating: 4.7,
    categories: ["business", "professional", "premium", "lightweight"],
  },
  {
    id: "do4",
    name: "Campus Lite Student Special",
    image: "/laptops/laptop-6.png",
    salePrice: 449,
    originalPrice: 649,
    discount: "31% OFF",
    rating: 4.5,
    categories: ["student", "budget", "lightweight", "best-sellers"],
  },
  {
    id: "do5",
    name: "ASUS Copilot+ AI Laptop Deal",
    image: "/premium-laptops/premium-6.png",
    salePrice: 1199,
    originalPrice: 1499,
    discount: "20% OFF",
    rating: 4.8,
    categories: ["ai-powered", "premium", "ultrabook", "new-arrivals"],
  },
  {
    id: "do6",
    name: "Spectre x360 2-in-1 Offer",
    image: "/laptops/laptop-2.png",
    salePrice: 1099,
    originalPrice: 1399,
    discount: "21% OFF",
    rating: 4.6,
    categories: ["two-in-one", "touchscreen", "premium", "creator"],
  },
  {
    id: "do7",
    name: "ASUS ROG Creator Workstation",
    image: "/gaming-laptops/game-2.png",
    salePrice: 2199,
    originalPrice: 2799,
    discount: "21% OFF",
    rating: 4.9,
    categories: ["creator", "workstation", "gaming", "high-performance"],
  },
  {
    id: "do8",
    name: "Zenbook Premium Luxury Edition",
    image: "/premium-laptops/premium-8.png",
    salePrice: 999,
    originalPrice: 1299,
    discount: "23% OFF",
    rating: 4.7,
    categories: ["luxury", "premium", "ultrabook", "macbook-alt"],
  },
  {
    id: "do9",
    name: "HP Pavilion Budget Gaming",
    image: "/gaming-laptops/game-5.png",
    salePrice: 999,
    originalPrice: 1299,
    discount: "23% OFF",
    rating: 4.4,
    categories: ["gaming", "budget", "rtx-gaming", "best-sellers"],
  },
  {
    id: "do10",
    name: "InfinityEdge Pro Duo Deal",
    image: "/premium-laptops/premium-5.png",
    salePrice: 1299,
    originalPrice: 1699,
    discount: "24% OFF",
    rating: 4.8,
    categories: ["premium", "touchscreen", "professional", "limited-edition"],
  },
  {
    id: "do11",
    name: "Gamer V8 Black Friday Price",
    image: "/laptops/laptop-1.png",
    salePrice: 692,
    originalPrice: 992,
    discount: "30% OFF",
    rating: 4.6,
    categories: ["gaming", "budget", "best-sellers", "limited-edition"],
  },
  {
    id: "do12",
    name: "CNN Best Tested 2024 Deal",
    image: "/premium-laptops/premium-1.png",
    salePrice: 1299,
    originalPrice: 1699,
    discount: "24% OFF",
    rating: 4.9,
    categories: ["premium", "ultrabook", "luxury", "new-arrivals"],
  },
];

export function dealToCollectionItem(deal: DealItem) {
  return {
    id: deal.id,
    name: deal.name,
    price: deal.salePrice,
    currency: "USD" as const,
    image: deal.image,
    badge: deal.discount,
  };
}
