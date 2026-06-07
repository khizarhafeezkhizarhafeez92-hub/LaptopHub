"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { NAV_LINKS } from "@/lib/nav";
import CartIconButton from "@/components/cart/CartIconButton";
import NavLinks from "@/components/NavLinks";
import ThemeToggle from "@/components/ThemeToggle";

export default function HomeNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openCart } = useCart();
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isLight
          ? scrolled || menuOpen
            ? "navbar-light navbar-light-scrolled"
            : "navbar-light"
          : scrolled || menuOpen
            ? "bg-[#0c1445]/95 backdrop-blur-xl border-b border-[#3b82f6]/40 shadow-lg shadow-[#10b981]/10"
            : "bg-[#0c1445]/50 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:h-[68px] sm:gap-3 sm:px-4 lg:px-6 xl:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center no-underline rounded-lg bg-white px-2 py-1 shadow-sm transition-shadow hover:shadow-md"
        >
          <Image
            src="/logo.png"
            alt="Laptop HUB"
            width={140}
            height={44}
            className="h-8 w-auto object-contain sm:h-9 xl:h-10"
            priority
          />
        </Link>

        <NavLinks variant="home" isLight={isLight} onNavigate={() => setMenuOpen(false)} />

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:gap-3">
          <ThemeToggle />

          <CartIconButton
            onClick={openCart}
            className={
              isLight
                ? "!border-[#10b981]/30 !bg-white !text-[#064e3b] hover:!bg-[#ECFDF5] hover:!text-[#059669]"
                : ""
            }
          />

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className={`flex h-9 w-9 items-center justify-center rounded-full lg:hidden cursor-pointer ${
              isLight
                ? "border border-gray-200 bg-gray-50 text-[#374151]"
                : "border border-[#3b82f6]/40 bg-[#3b82f6]/20 text-white/80"
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <span className="text-base">☰</span>}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className={`border-t px-4 py-3 lg:hidden ${
            isLight
              ? "border-blue-100 bg-white"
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
                className={`block rounded-xl px-4 py-3 text-sm font-semibold no-underline ${
                  isActive
                    ? isLight
                      ? "bg-[#D1FAE5] text-[#059669]"
                      : "bg-white/10 text-[#34d399]"
                    : isLight
                      ? "text-[#064e3b] hover:bg-[#ECFDF5] hover:text-[#059669]"
                      : "text-white/75 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
