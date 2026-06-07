"use client";

type ProgressSliderProps = {
  progress: number;
  blink?: boolean;
  size?: "sm" | "md" | "lg";
};

export default function ProgressSlider({
  progress,
  blink = false,
  size = "md",
}: ProgressSliderProps) {
  const isComplete = progress >= 100;
  const shouldBlink = blink || isComplete;

  const heightClass =
    size === "sm" ? "h-2" : size === "lg" ? "h-4" : "h-3";

  return (
    <div
      className={`space-y-2 ${shouldBlink ? "slider-blink-wrap" : ""}`}
    >
      <div className="flex items-center justify-between text-sm">
        <span className="text-white/70 font-medium">Order Progress</span>
        <span
          className={`font-bold text-lg ${
            isComplete ? "text-[#fcd34d] slider-blink-text" : "text-[#34d399]"
          }`}
        >
          {progress}%
        </span>
      </div>
      <div className={`relative ${shouldBlink ? "slider-blink-track" : ""}`}>
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          readOnly
          className={`cart-progress-slider w-full rounded-full appearance-none cursor-default ${heightClass} ${
            isComplete ? "cart-progress-luxury cart-progress-complete" : ""
          } ${shouldBlink ? "cart-progress-blink" : ""}`}
          aria-label={`Checkout progress ${progress} percent`}
        />
      </div>
      <div className="flex justify-between text-[10px] text-white/40 uppercase tracking-wide">
        <span>Cart</span>
        <span>Ship</span>
        <span>Pay</span>
        <span>Extras</span>
        <span>Luxury</span>
      </div>
    </div>
  );
}
