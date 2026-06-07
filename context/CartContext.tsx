"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import type { CollectionItem } from "@/lib/collection";
import { formatPrice } from "@/lib/collection";
import {
  CHECKBOX_OPTIONS,
  type CheckboxId,
} from "@/lib/checkout-options";
export type CartLineItem = CollectionItem & {
  lineId: string;
  quantity: number;
};

export type FlyAnimationPayload = {
  key: string;
  image: string;
  name: string;
  from: DOMRect;
};

type CheckboxState = Record<CheckboxId, boolean>;

const INITIAL_CHECKBOXES: CheckboxState = {
  agreeTerms: false,
  agreeWarranty: false,
  giftWrap: false,
  luxuryBox: false,
  vipMembership: false,
  prioritySupport: false,
  emailUpdates: false,
};

type CartContextValue = {
  items: CartLineItem[];
  totalCount: number;
  cartOpen: boolean;
  completed: boolean;
  deliveryCity: string;
  paymentMethod: string;
  shippingMethod: string;
  deliveryTime: string;
  checkboxes: CheckboxState;
  progress: number;
  cartOrderProgress: number;
  luxuryUnlocked: boolean;
  flyAnimation: FlyAnimationPayload | null;
  showToast: boolean;
  cartPulse: boolean;
  cartIconRef: RefObject<HTMLButtonElement | null>;
  addToCart: (item: CollectionItem, sourceRect?: DOMRect) => void;
  openCart: () => void;
  closeCart: () => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearFlyAnimation: () => void;
  onFlyComplete: () => void;
  dismissToast: () => void;
  setDeliveryCity: (value: string) => void;
  setPaymentMethod: (value: string) => void;
  setShippingMethod: (value: string) => void;
  setDeliveryTime: (value: string) => void;
  setCheckbox: (id: CheckboxId, value: boolean) => void;
  completeOrder: () => boolean;
  resetCheckout: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function calcProgress(
  itemCount: number,
  deliveryCity: string,
  shippingMethod: string,
  deliveryTime: string,
  paymentMethod: string,
  checkboxes: CheckboxState
): number {
  let score = 0;
  if (itemCount > 0) score += 15;
  if (deliveryCity) score += 10;
  if (shippingMethod) score += 15;
  if (deliveryTime) score += 15;
  if (paymentMethod) score += 15;

  const optionalBoxes = CHECKBOX_OPTIONS.filter((o) => !o.required);
  const checkedOptional = optionalBoxes.filter((o) => checkboxes[o.id]).length;
  score += Math.round((checkedOptional / optionalBoxes.length) * 20);

  if (checkboxes.agreeTerms) score += 10;

  return Math.min(score, 100);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [deliveryCity, setDeliveryCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [shippingMethod, setShippingMethod] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [checkboxes, setCheckboxes] = useState<CheckboxState>(INITIAL_CHECKBOXES);
  const [flyAnimation, setFlyAnimation] = useState<FlyAnimationPayload | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [cartPulse, setCartPulse] = useState(false);
  const cartIconRef = useRef<HTMLButtonElement>(null);
  const pendingOpenRef = useRef(false);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const cartOrderProgress = totalCount > 0 ? 100 : 0;

  const progress = useMemo(
    () =>
      calcProgress(
        totalCount,
        deliveryCity,
        shippingMethod,
        deliveryTime,
        paymentMethod,
        checkboxes
      ),
    [totalCount, deliveryCity, shippingMethod, deliveryTime, paymentMethod, checkboxes]
  );

  const luxuryUnlocked = progress >= 100;

  const setCheckbox = useCallback((id: CheckboxId, value: boolean) => {
    setCheckboxes((prev) => ({ ...prev, [id]: value }));
  }, []);

  const addToCart = useCallback((item: CollectionItem, sourceRect?: DOMRect) => {
    setCompleted(false);
    pendingOpenRef.current = true;

    setItems((prev) => {
      const existing = prev.find((line) => line.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.id === item.id
            ? { ...line, quantity: line.quantity + 1 }
            : line
        );
      }
      return [
        ...prev,
        {
          ...item,
          lineId: `${item.id}-${Date.now()}`,
          quantity: 1,
        },
      ];
    });

    if (sourceRect) {
      setFlyAnimation({
        key: `${item.id}-${Date.now()}`,
        image: item.image,
        name: item.name,
        from: sourceRect,
      });
    } else {
      setShowToast(true);
      setCartPulse(true);
      setCartOpen(true);
      setTimeout(() => setCartPulse(false), 700);
      setTimeout(() => setShowToast(false), 3200);
      pendingOpenRef.current = false;
    }
  }, []);

  const onFlyComplete = useCallback(() => {
    setFlyAnimation(null);
    setShowToast(true);
    setCartPulse(true);
    if (pendingOpenRef.current) {
      setCartOpen(true);
      pendingOpenRef.current = false;
    }
    setTimeout(() => setCartPulse(false), 700);
    setTimeout(() => setShowToast(false), 3200);
  }, []);

  const clearFlyAnimation = useCallback(() => {
    setFlyAnimation(null);
  }, []);

  const dismissToast = useCallback(() => setShowToast(false), []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((line) => line.lineId !== lineId));
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((line) => line.lineId !== lineId));
      return;
    }
    setItems((prev) =>
      prev.map((line) =>
        line.lineId === lineId ? { ...line, quantity } : line
      )
    );
  }, []);

  const completeOrder = useCallback(() => {
    if (totalCount <= 0) return false;
    setCompleted(true);
    return true;
  }, [totalCount]);

  const resetCheckout = useCallback(() => {
    setItems([]);
    setDeliveryCity("");
    setPaymentMethod("");
    setShippingMethod("");
    setDeliveryTime("");
    setCheckboxes(INITIAL_CHECKBOXES);
    setCompleted(false);
    setCartOpen(false);
    setShowToast(false);
    setFlyAnimation(null);
  }, []);

  const value = useMemo(
    () => ({
      items,
      totalCount,
      cartOpen,
      completed,
      deliveryCity,
      paymentMethod,
      shippingMethod,
      deliveryTime,
      checkboxes,
      progress,
      cartOrderProgress,
      luxuryUnlocked,
      flyAnimation,
      showToast,
      cartPulse,
      cartIconRef,
      addToCart,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      removeItem,
      updateQuantity,
      clearFlyAnimation,
      onFlyComplete,
      dismissToast,
      setDeliveryCity,
      setPaymentMethod,
      setShippingMethod,
      setDeliveryTime,
      setCheckbox,
      completeOrder,
      resetCheckout,
    }),
    [
      items,
      totalCount,
      cartOpen,
      completed,
      deliveryCity,
      paymentMethod,
      shippingMethod,
      deliveryTime,
      checkboxes,
      progress,
      cartOrderProgress,
      luxuryUnlocked,
      flyAnimation,
      showToast,
      cartPulse,
      addToCart,
      removeItem,
      updateQuantity,
      clearFlyAnimation,
      onFlyComplete,
      dismissToast,
      setCheckbox,
      completeOrder,
      resetCheckout,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export { formatPrice };
