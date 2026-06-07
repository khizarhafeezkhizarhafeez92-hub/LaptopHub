"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import AnimateOnScroll from "./AnimateOnScroll";
import LaptopCatalogHero from "./LaptopCatalogHero";
import LaptopCatalogToolbar from "./LaptopCatalogToolbar";
import LaptopDetailSlide from "./LaptopDetailSlide";
import LaptopGridCard from "./LaptopGridCard";
import {
  ALL_LAPTOPS,
  PRICE_RANGE_DEFAULT,
  getComparableUsdPrice,
  getLaptopRating,
  matchesSubFilter,
  type CollectionItem,
  type LaptopCategory,
  type PriceTier,
  type SortOption,
} from "@/lib/collection";

const VALID_CATEGORIES = new Set<LaptopCategory>([
  "all",
  "gaming",
  "business",
  "student",
  "premium",
]);

function parseCategory(value: string | null): LaptopCategory {
  if (value && VALID_CATEGORIES.has(value as LaptopCategory)) {
    return value as LaptopCategory;
  }
  return "all";
}

export default function LaptopCatalog() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<LaptopCategory>("all");
  const [subFilter, setSubFilter] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>(PRICE_RANGE_DEFAULT);
  const [priceTier, setPriceTier] = useState<PriceTier>("all");
  const [sort, setSort] = useState<SortOption>("top-rated");
  const [dealsOnly, setDealsOnly] = useState(false);
  const [detailItem, setDetailItem] = useState<CollectionItem | null>(null);

  useEffect(() => {
    const parsed = parseCategory(categoryParam);
    setCategory(parsed);
    setSubFilter("all");
  }, [categoryParam]);

  const filteredLaptops = useMemo(() => {
    const query = search.trim().toLowerCase();
    const [minP, maxP] = priceRange;

    let items = ALL_LAPTOPS.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query);
      const usd = getComparableUsdPrice(item);
      const matchesPrice = usd >= minP && usd <= maxP;
      const matchesSub =
        category === "all" || matchesSubFilter(item, subFilter);
      const matchesTier =
        priceTier === "all"
          ? true
          : priceTier === "budget"
            ? usd < 999
            : usd >= 1200;
      const matchesDeals =
        !dealsOnly ||
        (item.badge?.includes("%") ?? false) ||
        item.badge?.toLowerCase().includes("sale") ||
        item.badge?.toLowerCase().includes("off");

      return (
        matchesCategory &&
        matchesSearch &&
        matchesPrice &&
        matchesSub &&
        matchesTier &&
        matchesDeals
      );
    });

    items = [...items].sort((a, b) => {
      if (sort === "price-low")
        return getComparableUsdPrice(a) - getComparableUsdPrice(b);
      if (sort === "price-high")
        return getComparableUsdPrice(b) - getComparableUsdPrice(a);
      return getLaptopRating(b.id) - getLaptopRating(a.id);
    });

    return items;
  }, [search, category, subFilter, priceRange, priceTier, sort, dealsOnly]);

  function clearAllFilters() {
    setSearch("");
    setSubFilter("all");
    setPriceTier("all");
    setSort("top-rated");
    setDealsOnly(false);
    setPriceRange(PRICE_RANGE_DEFAULT);
  }

  return (
    <div className="bg-mix-section">
      <LaptopCatalogHero category={category} />
      <LaptopCatalogToolbar
        category={category}
        subFilter={subFilter}
        search={search}
        priceTier={priceTier}
        sort={sort}
        dealsOnly={dealsOnly}
        priceRange={priceRange}
        resultCount={filteredLaptops.length}
        onSubFilterChange={setSubFilter}
        onSearchChange={setSearch}
        onPriceTierChange={setPriceTier}
        onSortChange={setSort}
        onDealsOnlyChange={setDealsOnly}
        onPriceRangeChange={setPriceRange}
        onClearAll={clearAllFilters}
      />

      <section className="px-5 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-7xl">
          {filteredLaptops.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredLaptops.map((item, index) => (
                <AnimateOnScroll key={item.id} delay={index * 35}>
                  <LaptopGridCard item={item} onOpenDetail={setDetailItem} />
                </AnimateOnScroll>
              ))}
            </div>
          ) : (
            <EmptyState onClear={clearAllFilters} />
          )}
        </div>
      </section>

      <LaptopDetailSlide item={detailItem} onClose={() => setDetailItem(null)} />
    </div>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.04] py-16 text-center">
      <p className="text-sm font-medium text-white/60">No laptops found</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-3 rounded-full border border-[#34d399]/40 px-4 py-1.5 text-[11px] font-semibold text-[#34d399] cursor-pointer hover:bg-[#34d399]/10"
      >
        Clear All Filters
      </button>
    </div>
  );
}
