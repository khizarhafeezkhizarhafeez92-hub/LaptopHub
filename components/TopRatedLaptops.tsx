"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import CollectionCard from "./CollectionCard";
import { TOP_RATED_LAPTOPS } from "@/lib/collection";

export default function TopRatedLaptops() {
  return (
    <section className="relative bg-mix border-t border-[#34d399]/30 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <AnimateOnScroll>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              <span className="bg-gradient-to-r from-[#fbbf24] via-[#f97316] to-[#ef4444] bg-clip-text text-transparent">
                Top Rated
              </span>{" "}
              Laptops
            </h2>
            <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto">
              Editor picks and award-winning laptops — click any image to add to cart with price.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOP_RATED_LAPTOPS.map((item, index) => (
            <AnimateOnScroll key={item.id} delay={index * 80}>
              <CollectionCard item={item} />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
