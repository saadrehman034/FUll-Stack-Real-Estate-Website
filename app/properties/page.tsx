import type { Metadata } from "next";
import { Suspense } from "react";
import PropertiesPageClient from "@/components/property/PropertiesPageClient";
import { PROPERTIES } from "@/lib/data/properties";

export const metadata: Metadata = {
  title: "Luxury Properties",
  description:
    "Browse our curated collection of the world's most prestigious properties — ultra-luxury villas, penthouses, mansions and estates.",
};

export default function PropertiesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#FAF8F4' }}>
        <div className="w-8 h-8 rounded-full border-2 border-[#1A5240] border-t-transparent animate-spin" />
      </div>
    }>
      <PropertiesPageClient properties={PROPERTIES} />
    </Suspense>
  );
}
