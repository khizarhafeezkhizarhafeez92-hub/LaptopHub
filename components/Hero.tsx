import HeroCarousel from "./HeroCarousel";

const BUBBLES = [
  { size: 100, top: "5%", left: "8%", color: "rgba(59,130,246,0.35)" },
  { size: 75, top: "58%", left: "4%", color: "rgba(52,211,153,0.3)" },
  { size: 130, top: "22%", left: "48%", color: "rgba(6,182,212,0.25)" },
  { size: 60, top: "72%", left: "28%", color: "rgba(16,185,129,0.35)" },
  { size: 85, top: "10%", left: "75%", color: "rgba(37,99,235,0.3)" },
  { size: 110, top: "50%", left: "82%", color: "rgba(52,211,153,0.28)" },
  { size: 50, top: "35%", left: "90%", color: "rgba(6,182,212,0.32)" },
  { size: 70, top: "85%", left: "52%", color: "rgba(59,130,246,0.25)" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-mix">
      {/* Colorful ambient glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full blur-[80px]"
          style={{ background: "rgba(37, 99, 235, 0.55)" }}
        />
        <div
          className="absolute -bottom-40 -right-32 w-[500px] h-[500px] rounded-full blur-[80px]"
          style={{ background: "rgba(16, 185, 129, 0.5)" }}
        />
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[70px]"
          style={{ background: "rgba(6, 182, 212, 0.35)" }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[350px] h-[350px] rounded-full blur-[70px]"
          style={{ background: "rgba(30, 58, 138, 0.45)" }}
        />

        {BUBBLES.map((bubble, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: bubble.size,
              height: bubble.size,
              top: bubble.top,
              left: bubble.left,
              background: bubble.color,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20 sm:pt-32 sm:pb-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          <div className="hero-fade-in text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-white leading-tight mb-6 drop-shadow-lg">
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal tracking-wide">
                Computer And Laptop
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mt-1 bg-gradient-to-r from-[#60a5fa] via-[#34d399] to-[#6ee7b7] bg-clip-text text-transparent">
                Accessories
              </span>
            </h1>

            <p className="text-white/85 text-sm sm:text-base leading-relaxed mb-10 max-w-md mx-auto lg:mx-0 drop-shadow">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
              <button
                type="button"
                className="btn-primary w-full sm:w-auto px-10 py-3 rounded-full text-white text-sm font-semibold tracking-wide border-none cursor-pointer"
              >
                Buy Now
              </button>
              <button
                type="button"
                className="btn-ghost-white w-full sm:w-auto px-10 py-3 rounded-full text-sm font-semibold tracking-wide cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="hero-fade-in-delay order-1 lg:order-2">
            <HeroCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
