"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, navLinkText } from "@/lib/nav";

type NavLinksProps = {
  variant?: "home" | "default";
  isLight?: boolean;
  onNavigate?: () => void;
  className?: string;
};

export default function NavLinks({
  variant = "default",
  isLight = false,
  onNavigate,
  className = "",
}: NavLinksProps) {
  const pathname = usePathname();

  if (variant === "home") {
    return (
      <nav
        className={`hidden lg:flex flex-1 min-w-0 items-center justify-center gap-0.5 overflow-x-auto px-1 ${className}`}
        style={{ scrollbarWidth: "none" }}
      >
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold no-underline transition-all duration-300 xl:px-3.5 xl:py-2 xl:text-sm ${
                isActive
                  ? isLight
                    ? "home-nav-link-active bg-[#D1FAE5] text-[#059669]"
                    : "bg-white/10 text-[#34d399]"
                  : isLight
                    ? "home-nav-link text-[#064e3b] hover:bg-[#ECFDF5] hover:text-[#059669]"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="xl:hidden">{navLinkText(link, "short")}</span>
              <span className="hidden xl:inline">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <>
      {NAV_LINKS.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={`nav-link shrink-0 whitespace-nowrap px-2 xl:px-2.5 py-2 text-[10px] xl:text-[11px] font-medium no-underline uppercase tracking-wide rounded-md transition-colors ${
              isActive
                ? isLight
                  ? "text-[#059669] bg-[#10b981]/15"
                  : "text-[#34d399] bg-white/10"
                : isLight
                  ? "text-[#064e3b]/75 hover:text-[#059669]"
                  : "text-white/70 hover:text-white"
            }`}
          >
            <span className="2xl:hidden">{navLinkText(link, "short")}</span>
            <span className="hidden 2xl:inline">{link.label}</span>
          </Link>
        );
      })}
    </>
  );
}
