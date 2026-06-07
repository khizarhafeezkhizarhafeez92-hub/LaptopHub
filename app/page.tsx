import HomeNavbar from "@/components/HomeNavbar";
import Hero from "@/components/Hero";
import HomeAccordion from "@/components/HomeAccordion";
import LaptopCollection from "@/components/LaptopCollection";
import TopRatedLaptops from "@/components/TopRatedLaptops";
import TrustBadges from "@/components/TrustBadges";

export const metadata = {
  title: "LaptopHUB | Premium Laptops & Accessories",
  description:
    "Shop gaming, business, and student laptops. Best deals on premium laptops at LaptopHUB.",
};

export default function Home() {
  return (
    <main>
      <HomeNavbar />
      <Hero />
      <TrustBadges />
      <LaptopCollection />
      <TopRatedLaptops />
      <HomeAccordion />
    </main>
  );
}
