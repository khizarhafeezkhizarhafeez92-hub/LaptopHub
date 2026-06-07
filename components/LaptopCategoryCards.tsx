"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { LAPTOP_CATEGORY_CARDS } from "@/lib/collection";

export default function LaptopCategoryCards() {
  return (
    <div>
      <div className="mb-8 text-center sm:mb-10">
        <span className="mb-3 inline-block rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#34d399]">
          Our Collection
        </span>
        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Featured{" "}
          <span className="bg-gradient-to-r from-[#60a5fa] via-[#34d399] to-[#6ee7b7] bg-clip-text text-transparent">
            Categories
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-white/60 sm:text-base">
          Click a category to open the full laptop catalog on its own page.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {LAPTOP_CATEGORY_CARDS.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <Link
              href={`/collection?category=${cat.id}`}
              className="laptop-category-card group block overflow-hidden rounded-2xl border border-white/15 bg-white/[0.08] text-left no-underline shadow-lg backdrop-blur-md transition-all hover:border-[#34d399]/40 hover:shadow-[#34d399]/15"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <p className="absolute bottom-3 left-3 text-lg font-bold text-white">
                  {cat.title}
                </p>
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-[#34d399]">{cat.count}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/55">{cat.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#60a5fa] transition-colors group-hover:text-[#34d399]">
                  Browse <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
