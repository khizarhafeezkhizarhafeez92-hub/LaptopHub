import type { Metadata } from "next";
import { Inter } from "next/font/google";
import CartProviders from "@/components/CartProviders";
import ConditionalNavbar from "@/components/ConditionalNavbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "LaptopHUB | Premium Laptops & Accessories",
  description:
    "Shop gaming, business, and student laptops. Best deals on premium laptops at LaptopHUB.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/favicon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} h-full scroll-smooth bg-mix theme-dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");var m=t==="light"?"light":"dark";var r=document.documentElement;var b=document.body;r.setAttribute("data-theme",m);r.classList.remove("theme-dark","theme-light");r.classList.add(m==="light"?"theme-light":"theme-dark");r.style.colorScheme=m;if(m==="light"){r.style.backgroundColor="#f0fdf4";b.style.backgroundColor="#f0fdf4";b.style.color="#064e3b";}else{r.style.backgroundColor="#0c1445";b.style.backgroundColor="#0c1445";b.style.color="#ffffff";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full antialiased bg-mix">
        <ThemeProvider>
          <CartProviders>
            <ConditionalNavbar />
            {children}
            <Footer />
          </CartProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
