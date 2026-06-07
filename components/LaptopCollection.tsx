import LaptopCategoryCards from "./LaptopCategoryCards";

export default function LaptopCollection() {
  return (
    <section
      id="collection"
      className="relative border-t border-[#34d399]/30 bg-mix-section py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <LaptopCategoryCards />
      </div>
    </section>
  );
}
