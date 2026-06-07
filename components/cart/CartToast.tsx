"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartToast() {
  const { showToast, dismissToast } = useCart();

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] w-[min(92vw,380px)]"
        >
          <div className="luxury-toast relative flex items-center gap-3 px-5 py-4 rounded-2xl border border-[#34d399]/40 bg-[#0c1445]/90 backdrop-blur-2xl shadow-2xl shadow-[#3b82f6]/25 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#3b82f6]/10 via-[#34d399]/10 to-[#06b6d4]/10 pointer-events-none" />
            <div className="relative flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#34d399] flex items-center justify-center shadow-lg shadow-[#34d399]/30">
              <Check className="w-5 h-5 text-white" strokeWidth={3} />
            </div>
            <div className="relative flex-1 min-w-0">
              <p className="text-white font-semibold text-sm flex items-center gap-1.5">
                Laptop Added Successfully
                <Sparkles className="w-3.5 h-3.5 text-[#34d399]" />
              </p>
              <p className="text-white/50 text-xs mt-0.5">
                Premium item secured in your luxury cart
              </p>
            </div>
            <button
              type="button"
              onClick={dismissToast}
              className="relative flex-shrink-0 w-8 h-8 rounded-lg text-white/40 hover:text-white hover:bg-white/10 border-none cursor-pointer flex items-center justify-center"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
