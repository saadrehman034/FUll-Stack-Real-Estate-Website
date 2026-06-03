import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Self-hosted via next/font — zero external network request for fonts
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

// Load AI widget in a separate JS chunk — doesn't block the critical render path
const AIAssistant = dynamic(() => import("@/components/widgets/AIAssistant"));

export const metadata: Metadata = {
  title: {
    default: "Prestige Estates | Luxury Real Estate",
    template: "%s | Prestige Estates",
  },
  description:
    "Discover the world's most prestigious properties. Prestige Estates curates ultra-luxury villas, penthouses, mansions and estates for the most discerning clientele.",
  keywords: [
    "luxury real estate",
    "prestige estates",
    "luxury homes",
    "villas",
    "penthouses",
    "mansions",
    "Beverly Hills real estate",
    "Manhattan luxury",
    "Malibu estates",
  ],
  authors: [{ name: "Prestige Estates" }],
  creator: "Prestige Estates",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Prestige Estates",
    title: "Prestige Estates | Luxury Real Estate",
    description: "Where Luxury Meets Legacy. Discover the world's most prestigious properties.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Prestige Estates Luxury Property",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prestige Estates | Luxury Real Estate",
    description: "Where Luxury Meets Legacy.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="bg-[#FAF8F4] text-[#0F0F0F] antialiased overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AIAssistant />
      </body>
    </html>
  );
}
