"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice, type CartLineItem } from "@/context/CartContext";

type CartLineItemCardProps = {
  item: CartLineItem;
  onRemove: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  index: number;
};

export default function CartLineItemCard({
  item,
  onRemove,
  onIncrease,
  onDecrease,
  index,
}: CartLineItemCardProps) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 320, damping: 28, delay: index * 0.05 }}
      className="luxury-cart-item group relative rounded-2xl border border-white/10 bg-white/[0.07] backdrop-blur-xl p-3.5 hover:border-[#34d399]/40 hover:shadow-lg hover:shadow-[#3b82f6]/15 transition-shadow"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3b82f6]/5 via-transparent to-[#34d399]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="relative flex gap-3">
        <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 ring-1 ring-white/15 group-hover:ring-[#34d399]/50 transition-all">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div>
            <h4 className="text-white text-sm font-semibold truncate pr-6">
              {item.name}
            </h4>
            <p className="text-[#34d399] font-bold text-base mt-0.5">
              {formatPrice(item)}
            </p>
          </div>

          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-0.5">
              <button
                type="button"
                onClick={onDecrease}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 border-none cursor-pointer transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-white text-sm font-semibold tabular-nums">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={onIncrease}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-[#34d399] hover:bg-[#34d399]/10 border-none cursor-pointer transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={onRemove}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-400/10 border-none cursor-pointer transition-colors"
              aria-label="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  );
}
