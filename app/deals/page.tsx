import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import DealsOffersSection from "@/components/deals/DealsOffersSection";

export const metadata: Metadata = {
  title: "Exclusive Deals & Offers | LaptopHUB",
  description:
    "Find amazing discounts on premium laptops and unlock luxury rewards at LaptopHUB.",
};

export default function DealsPage() {
  return (
    <main>
      <PageBanner
        title="Exclusive Deals & Offers"
        subtitle="Find amazing discounts on premium laptops and unlock luxury rewards."
      />
      <DealsOffersSection />
    </main>
  );
}
