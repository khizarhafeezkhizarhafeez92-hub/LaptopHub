"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Truck, Shield, Headphones, BadgeCheck } from "lucide-react";
import { NAV_LINKS } from "@/lib/nav";
import { useTheme } from "@/context/ThemeContext";

const TRUST_ITEMS = [
  { icon: Truck, label: "Fast Delivery" },
  { icon: BadgeCheck, label: "Original Products" },
  { icon: Shield, label: "Warranty Included" },
  { icon: Headphones, label: "24/7 Support" },
];

const COLLECTION_LINKS = [
  { label: "All Laptops", href: "/collection?category=all" },
  { label: "Gaming", href: "/collection?category=gaming" },
  { label: "Business", href: "/collection?category=business" },
  { label: "Student", href: "/collection?category=student" },
  { label: "Premium", href: "/collection?category=premium" },
];

export default function Footer() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <footer
      className={`relative border-t ${
        isLight
          ? "border-[#10b981]/25 bg-gradient-to-b from-[#ecfdf5] to-white"
          : "border-[#34d399]/25 bg-gradient-to-b from-[#0c1445] to-[#020617]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block rounded-lg bg-white px-2 py-1 shadow-sm">
              <Image
                src="/logo.png"
                alt="LaptopHUB"
                width={130}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p
              className={`mt-4 text-sm leading-relaxed ${
                isLight ? "text-[#064e3b]/70" : "text-white/55"
              }`}
            >
              Your trusted destination for gaming, business, student and premium laptops — best
              deals, original products, fast delivery.
            </p>
            <div
              className={`mt-4 flex flex-col gap-2 text-xs ${
                isLight ? "text-[#064e3b]/60" : "text-white/45"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#34d399]" />
                Karachi, Pakistan
              </span>
              <span className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#34d399]" />
                +92 300 1234567
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#34d399]" />
                hello@laptophub.com
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3
              className={`mb-4 text-xs font-bold uppercase tracking-wider ${
                isLight ? "text-[#059669]" : "text-[#34d399]"
              }`}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm no-underline transition-colors ${
                      isLight
                        ? "text-[#064e3b]/75 hover:text-[#059669]"
                        : "text-white/60 hover:text-[#34d399]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3
              className={`mb-4 text-xs font-bold uppercase tracking-wider ${
                isLight ? "text-[#059669]" : "text-[#34d399]"
              }`}
            >
              Collections
            </h3>
            <ul className="space-y-2">
              {COLLECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm no-underline transition-colors ${
                      isLight
                        ? "text-[#064e3b]/75 hover:text-[#059669]"
                        : "text-white/60 hover:text-[#34d399]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + trust */}
          <div>
            <h3
              className={`mb-4 text-xs font-bold uppercase tracking-wider ${
                isLight ? "text-[#059669]" : "text-[#34d399]"
              }`}
            >
              Stay Updated
            </h3>
            <p
              className={`mb-3 text-sm ${isLight ? "text-[#064e3b]/65" : "text-white/50"}`}
            >
              Get latest laptop deals in your email.
            </p>
            <form
              className="flex flex-col gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email address"
                className={`rounded-full border px-4 py-2.5 text-sm outline-none focus:border-[#34d399]/50 ${
                  isLight
                    ? "border-[#10b981]/30 bg-white text-[#064e3b] placeholder:text-[#064e3b]/35"
                    : "border-white/15 bg-white/[0.08] text-white placeholder:text-white/35"
                }`}
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#2563eb] to-[#10b981] px-4 py-2.5 text-sm font-semibold text-white border-none cursor-pointer hover:opacity-90"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Trust row */}
        <div
          className={`mt-10 grid grid-cols-2 gap-3 border-t pt-8 sm:grid-cols-4 ${
            isLight ? "border-[#10b981]/20" : "border-white/10"
          }`}
        >
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 ${
                isLight
                  ? "border-[#10b981]/20 bg-white/80"
                  : "border-white/10 bg-white/[0.05]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0 text-[#34d399]" />
              <span
                className={`text-xs font-semibold ${
                  isLight ? "text-[#064e3b]/80" : "text-white/70"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        <div
          className={`mt-8 flex flex-col items-center justify-between gap-3 border-t pt-6 text-center sm:flex-row sm:text-left ${
            isLight ? "border-[#10b981]/20 text-[#064e3b]/50" : "border-white/10 text-white/40"
          }`}
        >
          <p className="text-xs">
            © {new Date().getFullYear()} LaptopHUB. All rights reserved.
          </p>
          <p className="text-xs">Premium laptops. Best deals. Fast delivery.</p>
        </div>
      </div>
    </footer>
  );
}
