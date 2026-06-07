import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | LaptopHUB",
  description:
    "Get in touch with LaptopHUB — email, phone, address, and store location map.",
};

export default function ContactPage() {
  return (
    <main>
      <PageBanner
        title="Contact Us"
        subtitle="Reach out via email, phone, or visit our store — we'd love to hear from you."
      />
      <ContactSection />
    </main>
  );
}
