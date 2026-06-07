"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, type CollectionItem } from "@/lib/collection";

type CollectionCardProps = {
  item: CollectionItem;
  showOurLaptopLabel?: boolean;
};

export default function CollectionCard({
  item,
  showOurLaptopLabel = false,
}: CollectionCardProps) {
  const { addToCart } = useCart();
  const imageRef = useRef<HTMLDivElement>(null);
  const [showLabel, setShowLabel] = useState(false);

  const priceLabel = formatPrice(item);

  function handleAddToCart(source: "image" | "button") {
    const rect = imageRef.current?.getBoundingClientRect();
    addToCart(item, rect);
    if (source === "image") {
      setShowLabel(true);
    }
  }

  function handleImageClick() {
    if (showLabel) {
      setShowLabel(false);
      return;
    }
    handleAddToCart("image");
    if (!showOurLaptopLabel) {
      setTimeout(() => setShowLabel(false), 2200);
    }
  }

  function handleBuyNow() {
    handleAddToCart("button");
  }

  return (
    <article className="collection-card product-card group rounded-2xl overflow-hidden border border-white/15 bg-white/10 backdrop-blur-md hover:border-[#34d399]/50 hover:bg-white/15 transition-all duration-300 hover:shadow-xl hover:shadow-[#3b82f6]/20 hover:-translate-y-1">
      <button
        type="button"
        onClick={handleImageClick}
        className="relative block w-full aspect-[4/3] bg-[#0c1445]/50 overflow-hidden cursor-pointer border-none p-0"
        aria-label={`View ${item.name} — ${priceLabel}`}
      >
        <div ref={imageRef} className="absolute inset-0">
          {item.badge && (
            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#34d399] text-[#0c1445]">
              {item.badge}
            </span>
          )}
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <AnimatePresence>
          {showOurLaptopLabel && showLabel && (
            <motion.div
              initial={{ opacity: 0, y: 12, x: 12 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, y: 8, x: 8 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="absolute bottom-3 right-3 z-20 max-w-[180px] rounded-xl border border-[#34d399]/40 bg-[#0c1445]/92 px-3 py-2.5 text-right shadow-xl shadow-[#34d399]/15 backdrop-blur-md pointer-events-none"
            >
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#34d399]">
                Our Laptop
              </p>
              <p className="mt-0.5 text-xs font-bold text-white leading-tight line-clamp-2">
                {item.name}
              </p>
              <p className="mt-0.5 text-sm font-extrabold text-[#60a5fa]">{priceLabel}</p>
              {item.description && (
                <p className="mt-1 text-[10px] leading-snug text-white/55 line-clamp-2">
                  {item.description}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!showOurLaptopLabel && showLabel && (
          <CenterCartOverlay priceLabel={priceLabel} name={item.name} />
        )}
      </button>

      <div className="p-4 sm:p-5">
        <h3 className="text-white font-semibold text-base sm:text-lg mb-1 group-hover:text-[#60a5fa] transition-colors line-clamp-1">
          {item.name}
        </h3>
        <p className="text-white font-bold text-lg sm:text-xl mb-3">{priceLabel}</p>

        <div className="flex gap-2 sm:gap-3">
          <motion.button
            type="button"
            onClick={() => handleAddToCart("button")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-semibold bg-gradient-to-r from-[#3b82f6] to-[#10b981] text-white border-none cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-[#3b82f6]/20"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </motion.button>
          <motion.button
            type="button"
            onClick={handleBuyNow}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-semibold btn-ghost-white cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            Buy Now
          </motion.button>
        </div>
      </div>
    </article>
  );
}

function CenterCartOverlay({
  priceLabel,
  name,
}: {
  priceLabel: string;
  name: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm pointer-events-none"
    >
      <p className="text-[#34d399] text-xs font-semibold uppercase tracking-wider mb-1">
        Added to Cart
      </p>
      <p className="text-white font-bold text-xl">{priceLabel}</p>
      <p className="text-white/60 text-sm mt-1">{name}</p>
    </motion.div>
  );
}
