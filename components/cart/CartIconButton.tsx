"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";

type CartIconButtonProps = {
  onClick: () => void;
  className?: string;
};

export default function CartIconButton({ onClick, className = "" }: CartIconButtonProps) {
  const { totalCount, cartPulse, cartIconRef, luxuryUnlocked, cartOrderProgress } =
    useCart();
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <motion.button
      ref={cartIconRef}
      type="button"
      data-cart-icon
      onClick={onClick}
      animate={
        cartPulse
          ? { scale: [1, 1.28, 1], rotate: [0, -8, 8, 0] }
          : { scale: 1 }
      }
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`icon-btn relative w-10 h-10 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
        luxuryUnlocked
          ? "text-[#fcd34d] border-[#fbbf24]/50 bg-[#fbbf24]/10 hover:bg-[#fbbf24]/20 shadow-lg shadow-[#fbbf24]/20"
          : isLight
            ? "text-[#064e3b]/80 hover:text-[#059669] border-[#10b981]/35 hover:border-[#059669]/60 bg-white/80 hover:bg-[#ecfdf5] hover:shadow-lg hover:shadow-[#10b981]/15"
            : "text-white/80 hover:text-[#34d399] border-[#3b82f6]/40 hover:border-[#34d399]/60 bg-[#3b82f6]/15 hover:bg-[#10b981]/15 hover:shadow-lg hover:shadow-[#34d399]/20"
      } ${className}`}
      aria-label={`Shopping cart, ${totalCount} items`}
    >
      <ShoppingCart className="w-[18px] h-[18px]" strokeWidth={2} />

      <motion.span
        key={totalCount}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
        className={`absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums ${
          luxuryUnlocked
            ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#1a1208]"
            : "bg-gradient-to-r from-[#34d399] to-[#06b6d4] text-[#0c1445]"
        }`}
      >
        {totalCount}
      </motion.span>

      {cartPulse && (
        <motion.span
          className="absolute inset-0 rounded-xl border-2 border-[#34d399]"
          initial={{ scale: 1, opacity: 0.9 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 0.65 }}
        />
      )}

      {totalCount > 0 && (
        <span
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 rounded-full overflow-hidden w-7"
          style={{ background: "rgba(52,211,153,0.25)" }}
          aria-hidden="true"
        >
          <motion.span
            className="block h-full rounded-full bg-gradient-to-r from-[#3b82f6] to-[#34d399]"
            initial={{ width: 0 }}
            animate={{ width: `${cartOrderProgress}%` }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          />
        </span>
      )}
    </motion.button>
  );
}
