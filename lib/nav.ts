export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Laptops", shortLabel: "Laptops", href: "/collection?category=all" },
  { label: "Gaming Laptops", shortLabel: "Gaming", href: "/collection?category=gaming" },
  { label: "Business Laptops", shortLabel: "Business", href: "/collection?category=business" },
  { label: "Student Laptops", shortLabel: "Student", href: "/collection?category=student" },
  { label: "Deals & Offers", shortLabel: "Deals", href: "/deals" },
  { label: "Contact Us", shortLabel: "Contact", href: "/contact" },
] as const;

export function navLinkText(
  link: (typeof NAV_LINKS)[number],
  variant: "full" | "short" = "full"
) {
  if (variant === "short" && "shortLabel" in link && link.shortLabel) {
    return link.shortLabel;
  }
  return link.label;
}
