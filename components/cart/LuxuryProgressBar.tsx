"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";

type LuxuryProgressBarProps = {
  progress: number;
  showComplete?: boolean;
};

export default function LuxuryProgressBar({
  progress,
  showComplete = true,
}: LuxuryProgressBarProps) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimated(progress));
    return () => cancelAnimationFrame(frame);
  }, [progress]);

  const isComplete = progress >= 100;

  return (
    <div className="luxury-progress-wrap rounded-2xl p-4 border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-3">
        <span className="text-white/70 text-xs font-semibold uppercase tracking-widest">
          Order Progress
        </span>
        <motion.span
          key={animated}
          initial={{ scale: 1.2, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-sm font-bold ${isComplete ? "text-[#34d399]" : "text-[#60a5fa]"}`}
        >
          {animated}%{isComplete && showComplete ? " Complete" : ""}
        </motion.span>
      </div>

      <div className="relative h-2.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full ${
            isComplete
              ? "luxury-progress-glow bg-gradient-to-r from-[#3b82f6] via-[#34d399] to-[#06b6d4]"
              : "bg-gradient-to-r from-[#3b82f6] to-[#34d399]"
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${animated}%` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        {isComplete && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>

      {isComplete && showComplete && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="flex items-center gap-2 mt-3 text-[#34d399] text-sm font-medium"
        >
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#34d399]/20">
            <Check className="w-3.5 h-3.5" strokeWidth={3} />
          </span>
          Luxury Order Ready for Checkout
        </motion.div>
      )}
    </div>
  );
}
