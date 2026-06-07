"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart, formatPrice } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { NAV_LINKS } from "@/lib/nav";
import CartIconButton from "@/components/cart/CartIconButton";
import NavLinks from "@/components/NavLinks";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { items, totalCount, openCart } = useCart();
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLight
          ? scrolled || menuOpen
            ? "navbar-light navbar-light-scrolled"
            : "navbar-light"
          : scrolled || menuOpen
            ? "bg-[#0c1445]/95 backdrop-blur-xl border-b border-[#3b82f6]/40 shadow-lg shadow-[#10b981]/10"
            : "bg-[#0c1445]/50 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center gap-2 sm:gap-3">
        <Link
          href="/"
          className="flex items-center no-underline group shrink-0 bg-white rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-md hover:shadow-lg transition-shadow"
        >
          <Image
            src="/logo.png"
            alt="Laptop HUB"
            width={160}
            height={50}
            className="h-9 sm:h-10 w-auto object-contain"
            priority
          />
        </Link>

        <nav
          className="hidden lg:flex flex-1 min-w-0 items-center justify-center gap-0.5 xl:gap-1 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          <NavLinks variant="default" isLight={isLight} />
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ThemeToggle />

          <button
            type="button"
            className={`icon-btn w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              isLight
                ? "text-[#064e3b]/80 hover:text-[#059669] border border-[#10b981]/35 hover:border-[#059669]/60 bg-white/80 hover:bg-[#ecfdf5] shadow-sm"
                : "text-white/80 hover:text-[#34d399] border border-[#3b82f6]/40 hover:border-[#34d399]/60 bg-[#3b82f6]/20 hover:bg-[#10b981]/20"
            }`}
            aria-label="Search"
          >
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
              <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
          </button>

          <CartIconButton onClick={openCart} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`lg:hidden w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer ${
              isLight
                ? "text-[#064e3b]/80 border border-[#10b981]/35 bg-white/80 shadow-sm"
                : "text-white/80 border border-[#3b82f6]/40 bg-[#3b82f6]/20"
            }`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
              {menuOpen ? (
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              ) : (
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className={`lg:hidden border-t px-5 py-4 flex flex-col gap-1 ${
            isLight
              ? "border-[#10b981]/25 bg-white/98 backdrop-blur-xl"
              : "border-white/10 bg-[#0c1445]/98 backdrop-blur-xl"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium no-underline uppercase tracking-wide transition-colors ${
                  isActive
                    ? isLight
                      ? "text-[#059669] bg-[#10b981]/15"
                      : "text-[#34d399] bg-white/10"
                    : isLight
                      ? "text-[#064e3b]/80 hover:text-[#059669] hover:bg-[#ecfdf5]"
                      : "text-white/75 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {totalCount > 0 && (
            <button
              type="button"
              onClick={openCart}
              className="mt-2 px-4 py-3 rounded-lg text-sm font-semibold text-left uppercase tracking-wide text-[#34d399] bg-white/10 border-none cursor-pointer"
            >
              Cart ({totalCount}) — {formatPrice(items[0])}+
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
