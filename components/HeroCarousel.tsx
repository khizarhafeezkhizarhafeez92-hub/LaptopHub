"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const SLIDES = [
  {
    src: "/carousel/slide-1.png",
    alt: "Premium dual laptops with aurora display",
  },
  {
    src: "/carousel/slide-2.png",
    alt: "Collection of high-performance ProArt laptops",
  },
  {
    src: "/carousel/slide-3.png",
    alt: "Premium laptops from top brands",
  },
  {
    src: "/carousel/slide-4.png",
    alt: "ASUS Zenbook ultra-slim laptop",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative w-full max-w-[560px] mx-auto lg:mx-0 lg:ml-auto">
      {/* Image frame */}
      <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl shadow-[#3b82f6]/30 border-2 border-[#3b82f6]/50 bg-[#0c1445]/60 ring-2 ring-[#10b981]/40">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="(max-width: 1024px) 90vw, 560px"
            />
          </div>
        ))}

        {/* Prev / Next */}
        <button
          type="button"
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-black/60 transition-colors cursor-pointer"
          aria-label="Previous slide"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-black/60 transition-colors cursor-pointer"
          aria-label="Next slide"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center lg:justify-end gap-2.5 mt-5">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full border-2 border-white transition-all cursor-pointer ${
              index === current
                ? "bg-[#34d399] scale-110 border-[#34d399]"
                : "bg-transparent hover:bg-[#3b82f6]/50 border-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
