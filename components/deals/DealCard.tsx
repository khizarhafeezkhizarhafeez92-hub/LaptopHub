"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { dealToCollectionItem, type DealItem } from "@/lib/deals-data";

type DealCardProps = {
  deal: DealItem;
  index: number;
};

export default function DealCard({ deal, index }: DealCardProps) {
  const { addToCart } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);
  const [wishlisted, setWishlisted] = useState(false);

  function handleAddToCart() {
    const rect = imageRef.current?.getBoundingClientRect();
    addToCart(dealToCollectionItem(deal), rect);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 260, damping: 24 }}
      className="deal-card group relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.07] backdrop-blur-xl hover:border-[#34d399]/40 hover:shadow-xl hover:shadow-[#3b82f6]/15 transition-all duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/5 via-transparent to-[#34d399]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div ref={imageRef} className="relative aspect-[4/3] overflow-hidden bg-[#0c1445]/50">
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-gradient-to-r from-[#ef4444] to-[#f97316] text-white shadow-lg">
          {deal.discount}
        </span>
        <button
          type="button"
          onClick={() => setWishlisted((w) => !w)}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-md cursor-pointer transition-all ${
            wishlisted
              ? "bg-[#ef4444]/30 text-[#fca5a5] border-[#ef4444]/50"
              : "bg-black/30 text-white/80 hover:text-[#fca5a5] hover:bg-[#ef4444]/20"
          }`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>
        <Image
          src={deal.image}
          alt={deal.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="relative p-4 sm:p-5">
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(deal.rating)
                  ? "text-[#fbbf24] fill-[#fbbf24]"
                  : "text-white/20"
              }`}
            />
          ))}
          <span className="text-white/50 text-xs ml-1 tabular-nums">{deal.rating}</span>
        </div>

        <h3 className="text-white font-semibold text-base mb-3 line-clamp-2 group-hover:text-[#60a5fa] transition-colors">
          {deal.name}
        </h3>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-[#34d399] font-bold text-xl">
            ${deal.salePrice.toLocaleString()}
          </span>
          <span className="text-white/40 text-sm line-through">
            ${deal.originalPrice.toLocaleString()}
          </span>
        </div>

        <motion.button
          type="button"
          onClick={handleAddToCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide border-none cursor-pointer bg-gradient-to-r from-[#3b82f6] to-[#10b981] text-white flex items-center justify-center gap-2 shadow-lg shadow-[#3b82f6]/20"
        >
          <ShoppingCart className="w-4 h-4" />
          Add To Cart
        </motion.button>
      </div>
    </motion.article>
  );
}
