"use client";

import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Tag } from "lucide-react";
import {
  DEALS_OFFERS,
  type DealCategoryId,
} from "@/lib/deals-data";
import DealCard from "./DealCard";
import DealsFilterPanel from "./DealsFilterPanel";
import Confetti, { useConfettiBurst } from "./Confetti";
import OrderSuccessModal from "./OrderSuccessModal";

export default function DealsOffersSection() {
  const [selected, setSelected] = useState<Set<DealCategoryId>>(new Set());
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderProgress, setOrderProgress] = useState(0);
  const [orderComplete, setOrderComplete] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const showConfetti = useConfettiBurst(showModal);

  const filteredDeals = useMemo(() => {
    if (selected.size === 0) return DEALS_OFFERS;
    return DEALS_OFFERS.filter((deal) =>
      deal.categories.some((cat) => selected.has(cat))
    );
  }, [selected]);

  const toggleCategory = useCallback((id: DealCategoryId) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clearFilters = useCallback(() => setSelected(new Set()), []);

  const handleApplyOrder = useCallback(() => {
    if (orderLoading) return;
    setOrderLoading(true);
    setOrderComplete(false);
    setOrderProgress(0);
    setShowModal(false);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 4 + Math.random() * 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setOrderProgress(100);
        setOrderComplete(true);
        setTimeout(() => {
          setOrderLoading(false);
          setShowModal(true);
        }, 400);
      } else {
        setOrderProgress(Math.round(progress));
      }
    }, 80);
  }, [orderLoading]);

  return (
    <>
      <Confetti active={showConfetti} />
      <OrderSuccessModal open={showModal} onClose={() => setShowModal(false)} />

      <section className="relative bg-mix-section border-t border-[#34d399]/20 py-12 sm:py-16">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 10% 20%, rgba(59,130,246,0.4) 0%, transparent 60%), radial-gradient(ellipse 45% 35% at 90% 80%, rgba(52,211,153,0.35) 0%, transparent 55%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
            {/* Deal cards — left / main */}
            <div className="flex-1 min-w-0 order-2 lg:order-1">
              {filteredDeals.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                  {filteredDeals.map((deal, index) => (
                    <DealCard key={deal.id} deal={deal} index={index} />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20 rounded-2xl border border-dashed border-white/15 bg-white/[0.03]"
                >
                  <Tag className="w-12 h-12 text-white/20 mx-auto mb-3" />
                  <p className="text-white/60 font-medium">No deals match your filters</p>
                  <p className="text-white/35 text-sm mt-1">Try selecting different categories</p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 px-6 py-2 rounded-full text-sm font-semibold text-[#34d399] border border-[#34d399]/40 bg-transparent cursor-pointer hover:bg-[#34d399]/10"
                  >
                    Clear Filters
                  </button>
                </motion.div>
              )}
            </div>

            {/* Premium filter — right side */}
            <div className="w-full lg:w-[320px] xl:w-[340px] shrink-0 order-1 lg:order-2">
              <DealsFilterPanel
                selected={selected}
                onToggle={toggleCategory}
                onClear={clearFilters}
                filteredCount={filteredDeals.length}
                totalCount={DEALS_OFFERS.length}
                orderProgress={orderProgress}
                orderLoading={orderLoading}
                orderComplete={orderComplete}
                onApplyOrder={handleApplyOrder}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
