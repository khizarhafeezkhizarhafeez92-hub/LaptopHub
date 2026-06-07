"use client";

import { useRouter } from "next/navigation";
import { ChevronDown, Flame, Search } from "lucide-react";
import {
  CATALOG_SUB_FILTERS,
  LAPTOP_CATEGORIES,
  PRICE_RANGE_MAX,
  PRICE_RANGE_MIN,
  type LaptopCategory,
  type PriceTier,
  type SortOption,
} from "@/lib/collection";

type LaptopCatalogToolbarProps = {
  category: LaptopCategory;
  subFilter: string;
  search: string;
  priceTier: PriceTier;
  sort: SortOption;
  dealsOnly: boolean;
  priceRange: [number, number];
  resultCount: number;
  onSubFilterChange: (id: string) => void;
  onSearchChange: (v: string) => void;
  onPriceTierChange: (tier: PriceTier) => void;
  onSortChange: (sort: SortOption) => void;
  onDealsOnlyChange: (v: boolean) => void;
  onPriceRangeChange: (range: [number, number]) => void;
  onClearAll: () => void;
};

export default function LaptopCatalogToolbar({
  category,
  subFilter,
  search,
  priceTier,
  sort,
  dealsOnly,
  priceRange,
  resultCount,
  onSubFilterChange,
  onSearchChange,
  onPriceTierChange,
  onSortChange,
  onDealsOnlyChange,
  onPriceRangeChange,
  onClearAll,
}: LaptopCatalogToolbarProps) {
  const router = useRouter();
  const [minPrice, maxPrice] = priceRange;

  const subFilters =
    category === "all"
      ? LAPTOP_CATEGORIES.map((c) => ({
          id: c.id,
          label: c.label,
          icon: c.id === "gaming" ? "🎮" : c.id === "business" ? "💼" : c.id === "student" ? "🎓" : c.id === "premium" ? "✨" : "💻",
        }))
      : CATALOG_SUB_FILTERS[category];

  function handleChipClick(id: string) {
    if (category === "all" && id !== category) {
      router.push(`/collection?category=${id}`);
      return;
    }
    onSubFilterChange(id);
  }

  return (
    <div className="catalog-toolbar mx-auto max-w-7xl px-5 sm:px-8">
      {/* Horizontal category / sub-filter chips */}
      <div className="catalog-toolbar-chips -mt-5 flex flex-wrap gap-2 rounded-2xl border border-white/15 bg-white/[0.92] p-3 shadow-xl backdrop-blur-md sm:gap-2.5 sm:p-4">
        {subFilters.map((chip) => {
          const isActive =
            category === "all" ? chip.id === category : chip.id === subFilter;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => handleChipClick(chip.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer border sm:px-4 sm:text-sm ${
                isActive
                  ? "border-[#34d399]/50 bg-gradient-to-r from-[#2563eb] to-[#10b981] text-white shadow-md"
                  : "border-gray-200 bg-white text-gray-600 hover:border-[#34d399]/40 hover:text-[#059669]"
              }`}
            >
              <span>{chip.icon}</span>
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Search + secondary filters row */}
      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:p-4">
        <div className="relative min-w-0 flex-1 sm:min-w-[200px] sm:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search laptops..."
            className="w-full rounded-full border border-white/15 bg-white/[0.08] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#34d399]/50"
          />
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1">
          {(["all", "budget", "premium"] as PriceTier[]).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => onPriceTierChange(tier)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition-all cursor-pointer border-none ${
                priceTier === tier
                  ? "bg-gradient-to-r from-[#2563eb] to-[#10b981] text-white"
                  : "bg-transparent text-white/65 hover:text-white"
              }`}
            >
              {tier === "all" ? "All" : tier === "budget" ? "Under $999" : "Premium"}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onDealsOnlyChange(!dealsOnly)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
            dealsOnly
              ? "border-[#f59e0b]/50 bg-[#f59e0b]/15 text-[#fbbf24]"
              : "border-white/15 bg-white/[0.06] text-white/65 hover:text-white"
          }`}
        >
          <Flame className="h-3.5 w-3.5" />
          Deals Only
        </button>

        <div className="relative">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="appearance-none rounded-full border border-white/15 bg-white/[0.08] py-2 pl-4 pr-9 text-xs font-semibold text-white outline-none cursor-pointer"
          >
            <option value="top-rated" className="bg-[#0c1445]">Top Rated</option>
            <option value="price-low" className="bg-[#0c1445]">Price: Low</option>
            <option value="price-high" className="bg-[#0c1445]">Price: High</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/50" />
        </div>

        <div className="hidden sm:flex items-center gap-2 min-w-[140px]">
          <input
            type="range"
            min={PRICE_RANGE_MIN}
            max={PRICE_RANGE_MAX}
            step={100}
            value={maxPrice}
            onChange={(e) =>
              onPriceRangeChange([minPrice, Number(e.target.value)])
            }
            className="collection-price-slider h-1.5 flex-1 cursor-pointer"
            aria-label="Max price"
          />
          <span className="text-[10px] font-semibold text-[#34d399] whitespace-nowrap">
            ${maxPrice}
          </span>
        </div>

        <span className="text-xs font-semibold text-white/50 sm:ml-auto">
          {resultCount} results
        </span>

        <button
          type="button"
          onClick={onClearAll}
          className="rounded-lg border border-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white/45 transition-all hover:border-[#34d399]/35 hover:text-[#34d399] cursor-pointer bg-transparent"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
