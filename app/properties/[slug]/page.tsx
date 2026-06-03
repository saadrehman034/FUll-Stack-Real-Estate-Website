import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Car,
  Calendar,
  Phone,
  Mail,
  ChevronLeft,
  Check,
} from "lucide-react";
import { PROPERTIES } from "@/lib/data/properties";
import { formatPriceFull, formatArea } from "@/lib/utils";
import MortgageCalculator from "@/components/property/MortgageCalculator";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = PROPERTIES.find((p) => p.slug === slug);
  if (!property) return { title: "Property Not Found" };

  return {
    title: property.title,
    description: property.description,
    openGraph: {
      images: [{ url: property.images[0], width: 1200, height: 630 }],
    },
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { slug } = await params;
  const property = PROPERTIES.find((p) => p.slug === slug);

  if (!property) notFound();

  return (
    <div className="min-h-screen bg-[#0F172A] pt-20">
      {/* Hero Gallery */}
      <section className="relative h-[70vh] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />

        {/* Back button */}
        <Link
          href="/properties"
          className="absolute top-6 left-6 z-10 flex items-center gap-2 text-white/80 hover:text-[#6366F1] transition-colors bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full"
        >
          <ChevronLeft size={18} />
          <span className="text-sm">Back to Properties</span>
        </Link>

        {/* Status badge */}
        <div className="absolute top-6 right-6 z-10">
          <span className="bg-[#6366F1] text-white text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full">
            {property.status === "for-sale" ? "For Sale" : "For Rent"}
          </span>
        </div>

        {/* Thumbnail strip */}
        {property.images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {property.images.slice(1).map((img, i) => (
              <div
                key={i}
                className="w-20 h-14 rounded-lg overflow-hidden border border-[#6366F1]/30"
              >
                <Image
                  src={img}
                  alt={`${property.title} ${i + 2}`}
                  width={80}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Property Details */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="label-accent">{property.propertyType}</span>
                {property.isNew && (
                  <span className="bg-[#6366F1]/10 border border-[#6366F1]/30 text-[#6366F1] text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                    New Listing
                  </span>
                )}
              </div>
              <h1
                className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {property.title}
              </h1>
              <div className="flex items-center gap-2 text-[#94A3B8]">
                <MapPin size={16} className="text-[#6366F1]" />
                <span>{property.location}</span>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-[#6366F1] mt-4">
                {formatPriceFull(property.price)}
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  icon: Bed,
                  value: property.bedrooms,
                  label: "Bedrooms",
                },
                {
                  icon: Bath,
                  value: property.bathrooms,
                  label: "Bathrooms",
                },
                {
                  icon: Maximize2,
                  value: formatArea(property.areaSqft),
                  label: "Living Area",
                },
                ...(property.garage
                  ? [{ icon: Car, value: property.garage, label: "Garage" }]
                  : property.yearBuilt
                    ? [
                        {
                          icon: Calendar,
                          value: property.yearBuilt,
                          label: "Year Built",
                        },
                      ]
                    : []),
              ].map(({ icon: Icon, value, label }, i) => (
                <div
                  key={i}
                  className="bg-[#1E293B] border border-[#6366F1]/10 rounded-xl p-4 text-center"
                >
                  <Icon size={20} className="text-[#6366F1] mx-auto mb-2" />
                  <p className="text-xl font-bold text-white">{value}</p>
                  <p className="text-xs text-[#94A3B8] mt-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2
                className="text-2xl font-semibold text-white mb-4"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                About This Property
              </h2>
              <p className="text-[#94A3B8] leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h2
                className="text-2xl font-semibold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Property Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check
                      size={16}
                      className="text-[#6366F1] mt-0.5 shrink-0"
                    />
                    <span className="text-[#94A3B8]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mortgage Calculator */}
            <div>
              <h2
                className="text-2xl font-semibold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Mortgage Estimate
              </h2>
              <MortgageCalculator initialPrice={property.price} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <div className="bg-[#1E293B] border border-[#6366F1]/15 rounded-2xl p-6 sticky top-24">
              <p className="label-accent mb-4">Listed By</p>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#6366F1]/30">
                  <Image
                    src={property.agent.photo}
                    alt={property.agent.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">
                    {property.agent.name}
                  </p>
                  <p className="text-[#6366F1] text-sm">
                    {property.agent.title}
                  </p>
                </div>
              </div>

              <p className="text-[#94A3B8] text-sm mb-6 leading-relaxed line-clamp-3">
                {property.agent.bio}
              </p>

              <div className="space-y-3 mb-6">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex items-center gap-3 text-[#94A3B8] hover:text-[#6366F1] transition-colors"
                >
                  <Phone size={16} className="text-[#6366F1]" />
                  <span className="text-sm">{property.agent.phone}</span>
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="flex items-center gap-3 text-[#94A3B8] hover:text-[#6366F1] transition-colors"
                >
                  <Mail size={16} className="text-[#6366F1]" />
                  <span className="text-sm">{property.agent.email}</span>
                </a>
              </div>

              <button className="w-full bg-[#6366F1] hover:bg-[#818CF8] text-white font-semibold py-3 rounded-xl transition-colors">
                Schedule Viewing
              </button>
              <button className="w-full mt-3 border border-[#6366F1]/30 hover:border-[#6366F1] text-white hover:text-[#6366F1] font-semibold py-3 rounded-xl transition-colors">
                Send Inquiry
              </button>
            </div>

            {/* Property Details */}
            <div className="bg-[#1E293B] border border-[#6366F1]/15 rounded-2xl p-6">
              <p className="label-accent mb-4">Property Details</p>
              <div className="space-y-3">
                {[
                  { label: "Property Type", value: property.propertyType },
                  { label: "Status", value: property.status },
                  {
                    label: "Year Built",
                    value: property.yearBuilt || "N/A",
                  },
                  { label: "City", value: property.city },
                  { label: "State", value: property.state },
                  ...(property.lotSizeSqft
                    ? [
                        {
                          label: "Lot Size",
                          value: formatArea(property.lotSizeSqft),
                        },
                      ]
                    : []),
                  { label: "Pool", value: property.pool ? "Yes" : "No" },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex justify-between py-2 border-b border-[#6366F1]/5"
                  >
                    <span className="text-[#94A3B8] text-sm">{label}</span>
                    <span className="text-white text-sm capitalize font-medium">
                      {String(value).replace(/-/g, " ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
