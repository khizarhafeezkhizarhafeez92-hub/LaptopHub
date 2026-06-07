"use client";

import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

function buildCartBadgeFavicon(count: number): string {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="32" fill="#e67e22"/>
      <rect x="14" y="18" width="36" height="22" rx="2" fill="#2c3e50"/>
      <rect x="16" y="20" width="32" height="16" rx="1" fill="#3498db"/>
      <path d="M28 26 L28 32 L32 29 L36 34 L34 24 Z" fill="white"/>
      <rect x="14" y="42" width="36" height="6" rx="1" fill="#bdc3c7"/>
      <circle cx="50" cy="14" r="12" fill="#ef4444"/>
      <text x="50" y="18" text-anchor="middle" fill="white" font-size="12" font-weight="bold" font-family="Arial,sans-serif">${count > 9 ? "9+" : count}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export default function CartFavicon() {
  const { totalCount } = useCart();

  useEffect(() => {
    const existing = document.querySelector<HTMLLinkElement>(
      "link[rel='icon'][data-cart-dynamic]"
    );

    if (totalCount === 0) {
      existing?.remove();
      return;
    }

    let link = existing;
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.setAttribute("data-cart-dynamic", "true");
      document.head.appendChild(link);
    }

    link.href = buildCartBadgeFavicon(totalCount);
  }, [totalCount]);

  useEffect(() => {
    return () => {
      document.querySelector("link[rel='icon'][data-cart-dynamic]")?.remove();
    };
  }, []);

  return null;
}
