"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  formatPrice,
  getLaptopRating,
  type CollectionItem,
} from "@/lib/collection";

type LaptopDetailSlideProps = {
  item: CollectionItem | null;
  onClose: () => void;
};

export default function LaptopDetailSlide({ item, onClose }: LaptopDetailSlideProps) {
  const imageRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  function handleAddToCart() {
    if (!item) return;
    const rect = imageRef.current?.getBoundingClientRect();
    addToCart(item, rect);
  }

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0c1445]/98 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#34d399]">
                Our Laptop
              </p>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <div
                ref={imageRef}
                className="relative mx-auto mb-6 h-56 w-56 overflow-hidden rounded-full border-4 border-[#34d399]/30 shadow-2xl shadow-[#34d399]/20 sm:h-64 sm:w-64"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="256px"
                  priority
                />
              </div>

              <h3 className="text-center text-xl font-bold text-white">{item.name}</h3>
              <div className="mt-2 flex items-center justify-center gap-1 text-[#fbbf24]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(getLaptopRating(item.id))
                        ? "fill-[#fbbf24]"
                        : "text-white/20"
                    }`}
                  />
                ))}
                <span className="ml-1 text-sm text-white/60">
                  {getLaptopRating(item.id).toFixed(1)}
                </span>
              </div>

              {item.description && (
                <p className="mt-4 text-center text-sm leading-relaxed text-white/65">
                  {item.description}
                </p>
              )}

              <p className="mt-6 text-center text-3xl font-extrabold text-[#34d399]">
                {formatPrice(item)}
              </p>

              {item.badge && (
                <p className="mt-2 text-center text-xs font-semibold uppercase tracking-wider text-[#60a5fa]">
                  {item.badge}
                </p>
              )}
            </div>

            <div className="border-t border-white/10 p-5">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#10b981] py-3.5 text-sm font-bold text-white shadow-lg cursor-pointer border-none"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
