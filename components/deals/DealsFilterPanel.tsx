"use client";

import { motion } from "framer-motion";
import { Check, Filter, Loader2, Sparkles } from "lucide-react";
import { DEAL_CATEGORIES, type DealCategoryId } from "@/lib/deals-data";

type DealsFilterPanelProps = {
  selected: Set<DealCategoryId>;
  onToggle: (id: DealCategoryId) => void;
  onClear: () => void;
  filteredCount: number;
  totalCount: number;
  orderProgress: number;
  orderLoading: boolean;
  orderComplete: boolean;
  onApplyOrder: () => void;
};

export default function DealsFilterPanel({
  selected,
  onToggle,
  onClear,
  filteredCount,
  totalCount,
  orderProgress,
  orderLoading,
  orderComplete,
  onApplyOrder,
}: DealsFilterPanelProps) {
  return (
    <aside className="deals-filter-panel sticky top-24 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-2xl overflow-hidden shadow-xl shadow-[#3b82f6]/10">
      <div className="px-5 py-4 border-b border-white/10 bg-gradient-to-r from-[#3b82f6]/10 to-[#34d399]/10">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-[#34d399]" />
          <h2 className="text-white font-bold text-sm uppercase tracking-widest">
            Premium Filters
          </h2>
        </div>
        <p className="text-white/45 text-xs flex items-center gap-1.5">
          <Filter className="w-3 h-3" />
          {filteredCount} of {totalCount} deals
          {selected.size > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="ml-auto text-[#34d399] hover:underline border-none bg-transparent cursor-pointer text-xs"
            >
              Clear all
            </button>
          )}
        </p>
      </div>

      <div className="px-4 py-4 max-h-[420px] overflow-y-auto space-y-1.5 deals-filter-scroll">
        {DEAL_CATEGORIES.map((cat) => {
          const checked = selected.has(cat.id);
          return (
            <label
              key={cat.id}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all border ${
                checked
                  ? "border-[#34d399]/40 bg-[#34d399]/10"
                  : "border-transparent hover:bg-white/5 hover:border-white/10"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(cat.id)}
                className="sr-only"
              />
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                  checked
                    ? "bg-gradient-to-br from-[#3b82f6] to-[#34d399] border-transparent"
                    : "border-white/25 bg-white/5"
                }`}
              >
                {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
              </span>
              <span className="text-white/80 text-xs sm:text-sm leading-snug">
                {cat.label}
              </span>
            </label>
          );
        })}
      </div>

      <div className="px-5 py-5 border-t border-white/10 space-y-4 bg-[#0c1445]/40">
        {(orderLoading || orderComplete) && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-white/60 font-medium">Processing Order</span>
              <span className="text-[#34d399] font-bold tabular-nums">{orderProgress}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] via-[#34d399] to-[#06b6d4] luxury-progress-glow"
                initial={{ width: 0 }}
                animate={{ width: `${orderProgress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>
            {orderComplete && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1.5 text-[#34d399] text-xs font-semibold"
              >
                <Check className="w-4 h-4" strokeWidth={3} />
                Order ready!
              </motion.p>
            )}
          </div>
        )}

        <motion.button
          type="button"
          onClick={onApplyOrder}
          disabled={orderLoading}
          whileHover={!orderLoading ? { scale: 1.02 } : {}}
          whileTap={!orderLoading ? { scale: 0.98 } : {}}
          className="w-full py-4 rounded-2xl text-sm font-bold uppercase tracking-wider border-none cursor-pointer disabled:cursor-wait luxury-deals-submit text-white flex items-center justify-center gap-2"
        >
          {orderLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Apply Deals &amp; Complete Order
            </>
          )}
        </motion.button>
      </div>
    </aside>
  );
}
