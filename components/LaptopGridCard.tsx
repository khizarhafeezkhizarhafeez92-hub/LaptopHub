"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import {
  formatPrice,
  getLaptopRating,
  type CollectionItem,
} from "@/lib/collection";
type LaptopGridCardProps = {
  item: CollectionItem;
  onOpenDetail: (item: CollectionItem) => void;
};

export default function LaptopGridCard({ item, onOpenDetail }: LaptopGridCardProps) {
  const { addToCart } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);
  const [wishlisted, setWishlisted] = useState(false);
  const rating = getLaptopRating(item.id);
  const priceLabel = formatPrice(item);

  function handleImageClick() {
    onOpenDetail(item);
  }

  function handleAddToCart() {
    const rect = imageRef.current?.getBoundingClientRect();
    addToCart(item, rect);
  }

  return (
    <article className="laptop-grid-card overflow-hidden rounded-2xl border border-white/15 bg-white/[0.92] shadow-md transition-all hover:shadow-xl hover:-translate-y-0.5">
      <div className="relative px-4 pt-4">
        {item.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-gradient-to-r from-[#ef4444] to-[#f97316] px-2 py-0.5 text-[9px] font-bold uppercase text-white shadow">
            ★ {item.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => setWishlisted((w) => !w)}
          className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer transition-all ${
            wishlisted
              ? "border-[#ef4444]/50 bg-[#ef4444]/15 text-[#ef4444]"
              : "border-gray-200 bg-white text-gray-400 hover:text-[#ef4444]"
          }`}
          aria-label="Wishlist"
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>

        <button
          type="button"
          onClick={handleImageClick}
          className="relative mx-auto block h-36 w-36 cursor-pointer overflow-hidden rounded-full shadow-lg sm:h-40 sm:w-40 bg-transparent p-0 border-none"
          aria-label={`View ${item.name}`}
        >
          <div ref={imageRef} className="relative h-full w-full rounded-full overflow-hidden bg-gray-100">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-500 hover:scale-110"
              sizes="160px"
            />
          </div>
        </button>
      </div>

      <div className="px-4 pb-4 pt-2 text-center">
        <div className="flex items-center justify-center gap-1.5">
          <h3 className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</h3>
          <span className="flex items-center gap-0.5 text-xs font-semibold text-[#f59e0b]">
            <Star className="h-3 w-3 fill-[#f59e0b]" />
            {rating.toFixed(1)}
          </span>
        </div>
        {item.description && (
          <p className="mt-1.5 text-[11px] leading-snug text-gray-500 line-clamp-2 px-1">
            {item.description}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <span className="text-base font-extrabold text-[#059669]">{priceLabel}</span>
          <motion.button
            type="button"
            onClick={handleAddToCart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] px-3 py-1.5 text-[10px] font-bold text-white shadow-md cursor-pointer border-none"
          >
            <ShoppingCart className="h-3 w-3" />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </article>
  );
}
