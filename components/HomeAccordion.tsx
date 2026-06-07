"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Layers } from "lucide-react";
import Link from "next/link";
import AnimateOnScroll from "./AnimateOnScroll";

type AccordionEntry = {
  id: string;
  question: string;
  content: ReactNode;
};

const ACCORDION_ITEMS: AccordionEntry[] = [
  {
    id: "featured-categories",
    question: "🔥 2. Featured Categories",
    content: (
      <div className="space-y-3">
        <p>Add clickable cards to jump straight into each laptop line:</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            { label: "Gaming Laptops", href: "/collection?category=gaming" },
            { label: "Student Laptops", href: "/collection?category=student" },
            { label: "Business Laptops", href: "/collection?category=business" },
            { label: "Budget Laptops", href: "/collection?category=student" },
            { label: "Premium Laptops", href: "/collection?category=premium" },
          ].map((card) => (
            <li key={card.label}>
              <Link
                href={card.href}
                className="inline-flex items-center gap-2 rounded-xl border border-[#34d399]/25 bg-white/[0.06] px-3 py-2 text-sm font-medium text-[#34d399] no-underline transition-colors hover:border-[#34d399]/50 hover:bg-[#34d399]/10"
              >
                {card.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "trending",
    question: "💥 3. Trending / Best Sellers",
    content: (
      <div className="space-y-3">
        <p>Show top laptops that shoppers love most:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Popular gaming laptops</li>
          <li>Most sold models</li>
          <li>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f59e0b]/20 px-2 py-0.5 text-xs font-semibold text-[#fbbf24]">
              🔥 Hot Deal
            </span>{" "}
            badge on trending picks
          </li>
        </ul>
        <p className="text-white/50 text-xs">Example brands to include:</p>
        <div className="flex flex-wrap gap-2">
          {["Dell", "HP", "Lenovo", "ASUS"].map((brand) => (
            <span
              key={brand}
              className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/75"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "deals",
    question: "💸 4. Deals & Discounts Section",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-[#fbbf24]">Up to 30% OFF</strong> on selected models
        </li>
        <li>Limited time offers with expiry dates</li>
        <li>Countdown timer for flash sales</li>
        <li>Coupon code box — enter code at checkout for extra savings</li>
      </ul>
    ),
  },
  {
    id: "compare",
    question: "⚡ 5. Compare Laptops Section",
    content: (
      <div className="space-y-3">
        <p>Let users compare specs side-by-side before buying:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>RAM, CPU, GPU, Price</li>
          <li>&ldquo;Add to Compare&rdquo; button on every product card</li>
          <li>Side-by-side layout for up to 3 laptops</li>
        </ul>
      </div>
    ),
  },
  {
    id: "why-us",
    question: "⭐ 6. Why Choose Us Section",
    content: (
      <div className="space-y-3">
        <p>Trust elements that build confidence:</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            { icon: "🚀", label: "Fast delivery" },
            { icon: "✅", label: "Original products" },
            { icon: "🛡️", label: "Warranty included" },
            { icon: "💬", label: "24/7 support" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-sm"
            >
              <span>{item.icon}</span>
              <span className="font-medium text-white/80">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "smart-filters",
    question: "🧠 7. Smart Filters / Search",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Price slider — set your budget range</li>
        <li>Brand filter — Dell, HP, Lenovo, ASUS &amp; more</li>
        <li>RAM filter — 8GB / 16GB / 32GB options</li>
        <li>Gaming / Office toggle switch for quick use-case filtering</li>
      </ul>
    ),
  },
  {
    id: "reviews",
    question: "🧾 8. Reviews Section",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Customer ratings — ⭐⭐⭐⭐⭐ star display</li>
        <li>Short testimonials from verified buyers</li>
        <li>Product images with review cards for social proof</li>
      </ul>
    ),
  },
  {
    id: "new-arrivals",
    question: "📦 9. New Arrivals Section",
    content: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Latest 2025–2026 laptop models</li>
        <li>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#3b82f6]/20 px-2 py-0.5 text-xs font-semibold text-[#60a5fa]">
            Just launched
          </span>{" "}
          badge on new products
        </li>
      </ul>
    ),
  },
  {
    id: "newsletter",
    question: "📩 10. Newsletter Section",
    content: (
      <div className="space-y-3">
        <p className="font-medium text-white/80">
          Get latest laptop deals in email
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#34d399]/50"
            readOnly
            aria-label="Email for newsletter"
          />
          <button
            type="button"
            className="rounded-full bg-gradient-to-r from-[#2563eb] to-[#10b981] px-5 py-2.5 text-sm font-semibold text-white border-none cursor-pointer hover:opacity-90"
          >
            Subscribe
          </button>
        </div>
        <p className="text-xs text-white/45">
          Email input + subscribe button — no spam, unsubscribe anytime.
        </p>
      </div>
    ),
  },
];

function AccordionItem({
  question,
  content,
  isOpen,
  onToggle,
}: {
  question: string;
  content: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-colors duration-300 ${
        isOpen
          ? "border-[#34d399]/50 bg-white/[0.1] shadow-lg shadow-[#3b82f6]/10"
          : "border-white/10 bg-white/[0.06] hover:border-[#3b82f6]/30"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left border-none cursor-pointer bg-transparent"
        aria-expanded={isOpen}
      >
        <span className="text-white font-semibold text-sm sm:text-base leading-snug">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#3b82f6]/20 border border-[#3b82f6]/30 flex items-center justify-center text-[#34d399]"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-white/65 text-sm leading-relaxed border-t border-white/10 pt-4">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HomeAccordion() {
  const [openId, setOpenId] = useState<string | null>(
    ACCORDION_ITEMS[0].id
  );

  return (
    <section className="relative bg-mix border-t border-[#34d399]/30 py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <AnimateOnScroll>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 text-[#34d399] text-xs font-semibold uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5" />
              Explore LaptopHUB
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
              Everything You Can{" "}
              <span className="bg-gradient-to-r from-[#60a5fa] via-[#34d399] to-[#06b6d4] bg-clip-text text-transparent">
                Discover
              </span>
            </h2>
            <p className="text-white/55 text-sm sm:text-base">
              Tap any section below to see what LaptopHUB offers
            </p>
          </div>
        </AnimateOnScroll>

        <div className="space-y-3">
          {ACCORDION_ITEMS.map((item, index) => (
            <AnimateOnScroll key={item.id} delay={index * 50}>
              <AccordionItem
                question={item.question}
                content={item.content}
                isOpen={openId === item.id}
                onToggle={() =>
                  setOpenId((current) =>
                    current === item.id ? null : item.id
                  )
                }
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
