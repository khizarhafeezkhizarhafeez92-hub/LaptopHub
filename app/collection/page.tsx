import { Suspense } from "react";
import type { Metadata } from "next";
import LaptopCatalog from "@/components/LaptopCatalog";

export const metadata: Metadata = {
  title: "Laptop Collection | LaptopHUB",
  description: "Browse gaming, business, student and premium laptops at LaptopHUB.",
};

export default function CollectionPage() {
  return (
    <main>
      <Suspense
        fallback={
          <div className="py-20 text-center text-white/50 text-sm">Loading laptops...</div>
        }
      >
        <LaptopCatalog />
      </Suspense>
    </main>
  );
}
