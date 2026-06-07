"use client";

import { CartProvider } from "@/context/CartContext";
import LuxuryCartSidebar from "@/components/cart/LuxuryCartSidebar";
import FlyToCart from "@/components/cart/FlyToCart";
import CartToast from "@/components/cart/CartToast";
import CartFavicon from "@/components/CartFavicon";

export default function CartProviders({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <CartFavicon />
      {children}
      <FlyToCart />
      <CartToast />
      <LuxuryCartSidebar />
    </CartProvider>
  );
}
