"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

type OrderSuccessModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function OrderSuccessModal({ open, onClose }: OrderSuccessModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[190] bg-black/60 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[195] w-[min(92vw,440px)] rounded-3xl border border-[#34d399]/40 bg-[#0c1445]/95 backdrop-blur-2xl p-8 shadow-2xl shadow-[#34d399]/20 text-center"
            role="dialog"
            aria-label="Order completed"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg text-white/50 hover:text-white hover:bg-white/10 border-none cursor-pointer flex items-center justify-center"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.15, stiffness: 400 }}
              className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#34d399] to-[#06b6d4] flex items-center justify-center shadow-xl shadow-[#34d399]/40"
            >
              <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={2.5} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-[#34d399] text-xl sm:text-2xl font-bold uppercase tracking-wide mb-3"
            >
              ✓ ORDER COMPLETED SUCCESSFULLY
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-white/75 text-sm leading-relaxed"
            >
              Thank you for choosing LaptopHUB. Your luxury order has been processed
              successfully.
            </motion.p>

            <motion.button
              type="button"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 w-full py-3.5 rounded-2xl text-sm font-bold uppercase tracking-wide border-none cursor-pointer btn-primary text-white"
            >
              Continue Shopping
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
