"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CATALOG_HERO, getLaptopsByCategory, type LaptopCategory } from "@/lib/collection";

type LaptopCatalogHeroProps = {
  category: LaptopCategory;
};

export default function LaptopCatalogHero({ category }: LaptopCatalogHeroProps) {
  const hero = CATALOG_HERO[category];
  const count = getLaptopsByCategory(category).length;

  return (
    <div
      className="relative overflow-hidden px-5 py-10 sm:px-8 sm:py-12"
      style={{
        background:
          "linear-gradient(135deg, #0c1445 0%, #1e3a8a 35%, #064e3b 70%, #0f3460 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 100% 0%, rgba(59,130,246,0.5) 0%, transparent 55%), radial-gradient(ellipse 50% 70% at 0% 100%, rgba(16,185,129,0.45) 0%, transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/#collection"
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/75 no-underline transition-colors hover:text-[#34d399]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          <span>{hero.badgeIcon}</span>
          {count} {hero.badge}
        </span>

        <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
          {hero.prefix}{" "}
          <span className="bg-gradient-to-r from-[#fbbf24] via-[#34d399] to-[#60a5fa] bg-clip-text text-transparent">
            {hero.highlight}
          </span>{" "}
          {hero.suffix}
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          {hero.subtitle}
        </p>
      </div>
    </div>
  );
}
