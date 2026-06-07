"use client";

import Image from "next/image";
import {
  CHECKBOX_OPTIONS,
  DELIVERY_TIME_OPTIONS,
  LUXURY_REWARDS,
  PAYMENT_OPTIONS,
  SHIPPING_OPTIONS,
  type CheckboxId,
} from "@/lib/checkout-options";
import { useCart, formatPrice } from "@/context/CartContext";
import ProgressSlider from "./ProgressSlider";

function findLabel<T extends { id: string; label: string }>(
  options: T[],
  id: string
): string {
  return options.find((o) => o.id === id)?.label ?? "—";
}

export function LuxuryRewardBanner() {
  const { luxuryUnlocked, progress } = useCart();

  if (!luxuryUnlocked) return null;

  return (
    <div className="luxury-reward-banner rounded-2xl p-5 border border-[#fbbf24]/50 bg-gradient-to-br from-[#1a1208]/90 via-[#2d1f0f]/90 to-[#0c1445]/90 shadow-lg shadow-[#fbbf24]/20">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl" aria-hidden="true">👑</span>
        <h3 className="text-[#fcd34d] font-bold text-lg uppercase tracking-wide">
          Luxury Reward Unlocked!
        </h3>
      </div>
      <p className="text-white/70 text-sm mb-3">
        100% complete — click Successfully Completed to claim all rewards!
      </p>
      <ul className="space-y-2">
        {LUXURY_REWARDS.map((reward) => (
          <li key={reward} className="flex items-center gap-2 text-sm text-[#fde68a]">
            <span className="text-[#fbbf24]">★</span>
            {reward}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LuxurySuccessScreen({ onContinue }: { onContinue: () => void }) {
  const {
    items,
    deliveryCity,
    paymentMethod,
    shippingMethod,
    deliveryTime,
    checkboxes,
  } = useCart();

  const selectedCheckboxes = CHECKBOX_OPTIONS.filter(
    (o) => checkboxes[o.id as CheckboxId]
  );

  const totalItems = items.length;

  return (
    <div className="luxury-success space-y-6 text-left">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] flex items-center justify-center text-4xl shadow-xl shadow-[#fbbf24]/40 slider-blink-wrap">
          👑
        </div>
        <h3 className="text-[#fcd34d] text-2xl sm:text-3xl font-bold mb-1 uppercase tracking-wide slider-blink-text">
          Successfully Completed!
        </h3>
        <p className="text-white/70 text-sm">
          Your full order summary — everything is confirmed
        </p>
      </div>

      <div className="rounded-2xl border border-[#fbbf24]/40 bg-[#fbbf24]/5 p-5 slider-blink-track">
        <ProgressSlider progress={100} blink size="lg" />
      </div>

      <div className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-3">
        <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/10 pb-2">
          Cart Items ({totalItems})
        </h4>
        {items.map((item) => (
          <div
            key={item.lineId}
            className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
          >
            <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{item.name}</p>
              <p className="text-[#34d399] text-xs font-bold">
                {formatPrice(item)} × {item.quantity}
              </p>
            </div>
            <span className="text-[#fbbf24] text-lg">✓</span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-3">
        <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/10 pb-2">
          Delivery Details
        </h4>
        <SummaryRow label="City" value={deliveryCity} />
        <SummaryRow
          label="Shipping"
          value={findLabel(SHIPPING_OPTIONS, shippingMethod)}
        />
        <SummaryRow
          label="Time Slot"
          value={findLabel(DELIVERY_TIME_OPTIONS, deliveryTime)}
        />
      </div>

      <div className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-3">
        <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/10 pb-2">
          Payment Method
        </h4>
        <SummaryRow
          label="Selected"
          value={findLabel(PAYMENT_OPTIONS, paymentMethod)}
        />
      </div>

      <div className="rounded-xl border border-white/15 bg-white/5 p-4 space-y-2">
        <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/10 pb-2 mb-2">
          Selected Add-ons ({selectedCheckboxes.length})
        </h4>
        {selectedCheckboxes.map((option) => (
          <p
            key={option.id}
            className="text-white/90 text-sm flex items-center gap-2"
          >
            <span className="text-[#34d399]">☑</span> {option.label}
          </p>
        ))}
      </div>

      <div className="rounded-xl border border-[#fbbf24]/30 bg-[#fbbf24]/10 p-4 space-y-2 luxury-reward-banner">
        <p className="text-[#fcd34d] text-xs font-bold uppercase tracking-wider mb-2">
          👑 Your Luxury Bonuses
        </p>
        {LUXURY_REWARDS.map((reward) => (
          <p key={reward} className="text-white/90 text-sm flex items-center gap-2">
            <span className="text-[#fbbf24]">✓</span> {reward}
          </p>
        ))}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="w-full py-4 rounded-full text-sm font-bold uppercase tracking-wide border-none cursor-pointer bg-gradient-to-r from-[#fbbf24] via-[#f59e0b] to-[#d97706] text-[#1a1208] hover:scale-[1.02] transition-transform shadow-lg shadow-[#fbbf24]/30 slider-blink-wrap"
      >
        Continue Shopping
      </button>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 text-sm">
      <span className="text-white/50 shrink-0">{label}</span>
      <span className="text-white font-medium text-right">{value}</span>
    </div>
  );
}

export default function CheckoutFormFields({ idPrefix = "" }: { idPrefix?: string }) {
  const {
    deliveryCity,
    paymentMethod,
    shippingMethod,
    deliveryTime,
    checkboxes,
    progress,
    luxuryUnlocked,
    setDeliveryCity,
    setPaymentMethod,
    setShippingMethod,
    setDeliveryTime,
    setCheckbox,
  } = useCart();

  const prefix = idPrefix ? `${idPrefix}-` : "";

  return (
    <div className="space-y-6">
      <ProgressSlider progress={progress} blink={luxuryUnlocked} />

      <LuxuryRewardBanner />

      <div>
        <label
          htmlFor={`${prefix}delivery-city`}
          className="block text-white/80 text-sm font-medium mb-2"
        >
          Delivery City
        </label>
        <select
          id={`${prefix}delivery-city`}
          value={deliveryCity}
          onChange={(e) => setDeliveryCity(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm cursor-pointer focus:border-[#34d399] focus:outline-none"
        >
          {["Select delivery city", "Islamabad", "Karachi", "Lahore", "Rawalpindi", "Peshawar", "Multan", "Faisalabad"].map((city) => (
            <option
              key={city}
              value={city === "Select delivery city" ? "" : city}
              className="bg-[#0c1445] text-white"
            >
              {city}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="text-white/80 text-sm font-medium mb-3">Shipping Speed</legend>
        <div className="space-y-2">
          {SHIPPING_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:border-[#34d399]/40 transition-colors"
            >
              <input
                type="radio"
                name={`${prefix}shipping`}
                checked={shippingMethod === option.id}
                onChange={() => setShippingMethod(option.id)}
                className="w-4 h-4 accent-[#34d399]"
              />
              <span className="text-white text-sm">{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-white/80 text-sm font-medium mb-3">Preferred Delivery Time</legend>
        <div className="space-y-2">
          {DELIVERY_TIME_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:border-[#34d399]/40 transition-colors"
            >
              <input
                type="radio"
                name={`${prefix}delivery-time`}
                checked={deliveryTime === option.id}
                onChange={() => setDeliveryTime(option.id)}
                className="w-4 h-4 accent-[#34d399]"
              />
              <span className="text-white text-sm">{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-white/80 text-sm font-medium mb-3">Payment Method</legend>
        <div className="space-y-2">
          {PAYMENT_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:border-[#34d399]/40 transition-colors"
            >
              <input
                type="radio"
                name={`${prefix}payment`}
                checked={paymentMethod === option.id}
                onChange={() => setPaymentMethod(option.id)}
                className="w-4 h-4 accent-[#34d399]"
              />
              <span className="text-white text-sm">{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-white/80 text-sm font-medium mb-3">Add-ons &amp; Confirmations</legend>
        <div className="space-y-2">
          {CHECKBOX_OPTIONS.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:border-[#34d399]/40 transition-colors"
            >
              <input
                type="checkbox"
                checked={checkboxes[option.id as CheckboxId]}
                onChange={(e) => setCheckbox(option.id as CheckboxId, e.target.checked)}
                className="w-4 h-4 accent-[#34d399] rounded shrink-0"
              />
              <span className="text-white text-sm">
                {option.label}
                {option.required && <span className="text-[#fbbf24] ml-1">*</span>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
