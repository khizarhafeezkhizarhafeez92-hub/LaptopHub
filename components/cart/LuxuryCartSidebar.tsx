"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, X, ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CheckoutFormFields from "@/components/CheckoutFormFields";
import CartLineItemCard from "./CartLineItemCard";
import LuxuryProgressBar from "./LuxuryProgressBar";
import SidebarParticles from "./SidebarParticles";

export default function LuxuryCartSidebar() {
  const {
    items,
    totalCount,
    cartOpen,
    completed,
    cartOrderProgress,
    closeCart,
    removeItem,
    updateQuantity,
    completeOrder,
    resetCheckout,
  } = useCart();

  const [checkoutExpanded, setCheckoutExpanded] = useState(false);

  function handleComplete() {
    completeOrder();
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#020617]/60 backdrop-blur-md"
            onClick={closeCart}
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 z-[70] h-full w-full max-w-[420px] flex flex-col overflow-hidden luxury-sidebar border-l border-[#3b82f6]/30 shadow-2xl shadow-[#3b82f6]/20"
            role="dialog"
            aria-label="Luxury shopping cart"
          >
            <SidebarParticles />

            <div className="relative flex items-center justify-between px-5 py-5 border-b border-white/10 bg-white/[0.03] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#34d399] flex items-center justify-center shadow-lg shadow-[#34d399]/25">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg tracking-tight">
                    Luxury Cart
                  </h2>
                  <p className="text-white/45 text-xs">
                    {totalCount} premium item{totalCount !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="w-9 h-9 rounded-xl text-white/60 hover:text-white hover:bg-white/10 border border-white/10 cursor-pointer flex items-center justify-center transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {totalCount > 0 && (
                <LuxuryProgressBar progress={cartOrderProgress} />
              )}

              {items.length > 0 ? (
                <ul className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {items.map((item, index) => (
                      <CartLineItemCard
                        key={item.lineId}
                        item={item}
                        index={index}
                        onRemove={() => removeItem(item.lineId)}
                        onIncrease={() =>
                          updateQuantity(item.lineId, item.quantity + 1)
                        }
                        onDecrease={() =>
                          updateQuantity(item.lineId, item.quantity - 1)
                        }
                      />
                    ))}
                  </AnimatePresence>
                </ul>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16 rounded-2xl border border-dashed border-white/15 bg-white/[0.03]"
                >
                  <ShoppingBag className="w-12 h-12 text-white/20 mx-auto mb-3" />
                  <p className="text-white/50 text-sm">Your luxury cart is empty</p>
                  <p className="text-white/30 text-xs mt-1">
                    Add a premium laptop to begin
                  </p>
                </motion.div>
              )}

              {totalCount > 0 && !completed && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setCheckoutExpanded((v) => !v)}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-left border-none cursor-pointer bg-transparent hover:bg-white/5 transition-colors"
                  >
                    <span className="text-white/80 text-sm font-semibold">
                      Checkout Details (Optional)
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/50 transition-transform ${checkoutExpanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {checkoutExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 border-t border-white/10 pt-4">
                          <CheckoutFormFields idPrefix="sidebar" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {totalCount > 0 && (
              <div className="relative px-5 py-5 border-t border-white/10 bg-[#0c1445]/80 backdrop-blur-xl space-y-3">
                {!completed ? (
                  <>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/60">Subtotal</span>
                      <span className="text-white font-bold text-lg">
                        {items.length} line{items.length !== 1 ? "s" : ""} · {totalCount} qty
                      </span>
                    </div>
                    <motion.button
                      type="button"
                      onClick={handleComplete}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-2xl text-sm font-bold uppercase tracking-wider border-none cursor-pointer luxury-cta-gold text-[#1a1208]"
                    >
                      Successfully Completed
                    </motion.button>
                  </>
                ) : (
                  <AnimatePresence>
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      className="order-success-card rounded-2xl border border-[#34d399]/50 bg-gradient-to-br from-[#34d399]/15 via-[#3b82f6]/10 to-[#06b6d4]/10 p-5 text-center backdrop-blur-xl"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.15, stiffness: 400 }}
                        className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-[#34d399] to-[#06b6d4] flex items-center justify-center shadow-lg shadow-[#34d399]/40"
                      >
                        <CheckCircle2 className="w-8 h-8 text-white" strokeWidth={2.5} />
                      </motion.div>
                      <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.25 }}
                        className="text-[#34d399] text-lg font-bold uppercase tracking-wide mb-1"
                      >
                        Order Successfully Completed
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 }}
                        className="text-white/70 text-sm mb-4"
                      >
                        Your luxury laptop order has been placed. Thank you for shopping at LaptopHUB!
                      </motion.p>
                      <motion.button
                        type="button"
                        onClick={resetCheckout}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.45 }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full py-3 rounded-xl text-sm font-semibold border border-[#34d399]/40 bg-[#34d399]/10 text-[#34d399] cursor-pointer hover:bg-[#34d399]/20 transition-colors"
                      >
                        Continue Shopping
                      </motion.button>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
