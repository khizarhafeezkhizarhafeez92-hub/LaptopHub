export const CITIES = [
  "Select delivery city",
  "Islamabad",
  "Karachi",
  "Lahore",
  "Rawalpindi",
  "Peshawar",
  "Multan",
  "Faisalabad",
];

export const PAYMENT_OPTIONS = [
  { id: "cod", label: "Cash on Delivery" },
  { id: "card", label: "Credit / Debit Card" },
  { id: "bank", label: "Bank Transfer" },
  { id: "paypal", label: "PayPal" },
  { id: "installment", label: "Easy Monthly Installments" },
];

export const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard Delivery (5–7 days)" },
  { id: "express", label: "Express Delivery (2–3 days)" },
  { id: "same-day", label: "Same-Day Delivery" },
  { id: "luxury", label: "Luxury White-Glove Delivery" },
];

export const DELIVERY_TIME_OPTIONS = [
  { id: "morning", label: "Morning (9 AM – 12 PM)" },
  { id: "afternoon", label: "Afternoon (12 PM – 5 PM)" },
  { id: "evening", label: "Evening (5 PM – 9 PM)" },
];

export const CHECKBOX_OPTIONS = [
  { id: "agreeTerms", label: "I agree to terms & conditions", required: true },
  { id: "agreeWarranty", label: "Add 1-year extended warranty", required: false },
  { id: "giftWrap", label: "Premium gift wrapping", required: false },
  { id: "luxuryBox", label: "Luxury unboxing experience box", required: false },
  { id: "vipMembership", label: "Join VIP LaptopHUB membership", required: false },
  { id: "prioritySupport", label: "24/7 priority customer support", required: false },
  { id: "emailUpdates", label: "Send me exclusive deals & updates", required: false },
] as const;

export type CheckboxId = (typeof CHECKBOX_OPTIONS)[number]["id"];

export const LUXURY_REWARDS = [
  "Free Luxury Gift Box worth $49",
  "VIP Priority Express Shipping",
  "Premium Leather Laptop Sleeve",
  "Exclusive Gold Member Badge",
];
