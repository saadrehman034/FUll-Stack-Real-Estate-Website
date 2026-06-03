import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Begin your journey with Prestige Estates. Our advisors are available to assist you with any inquiry.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] pt-20">
      <ContactSection />
    </div>
  );
}
