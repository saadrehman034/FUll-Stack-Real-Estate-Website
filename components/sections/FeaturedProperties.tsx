'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, type Variants } from 'framer-motion'
import { MapPin, Bed, Bath, Maximize2, Heart } from 'lucide-react'
import { formatPrice, formatArea } from '@/lib/utils'
import type { Property } from '@/types'
import { useState } from 'react'
import { ButtonColorful } from '@/components/ui/button-colorful'

interface FeaturedPropertiesProps {
  properties: Property[]
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

const headingVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
}

export default function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
  return (
    <section className="py-28" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A35A]" />
            <p className="label-accent text-xs tracking-[0.3em]">Curated Selection</p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A35A]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: '#0F0F0F',
            }}
          >
            Featured Properties
          </h2>
          <div className="gold-bar mx-auto mb-6" />
          <p className="text-[#6B7280] max-w-xl mx-auto text-base leading-relaxed">
            Each property is personally curated to meet the expectations of the world&apos;s
            most discerning buyers.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {properties.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-14"
        >
          <Link href="/properties">
            <ButtonColorful
              label="View All Properties"
              variant="vivid"
              className="px-10 h-12 text-sm tracking-wide"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function PropertyCard({ property, index }: { property: Property; index: number }) {
  const [saved, setSaved] = useState(false)

  return (
    <motion.div variants={cardVariants}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="group bg-white rounded-2xl overflow-hidden transition-all duration-400"
        style={{
          border: '1px solid rgba(26,82,64,0.08)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.12), 0 0 0 1px rgba(201,163,90,0.2)';
          e.currentTarget.style.borderColor = 'rgba(201,163,90,0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
          e.currentTarget.style.borderColor = 'rgba(26,82,64,0.08)';
        }}
      >
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            priority={index < 3}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Save button */}
          <button
            onClick={(e) => { e.preventDefault(); setSaved((v) => !v); }}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 z-10"
            style={{
              backgroundColor: saved ? '#1A5240' : 'rgba(255,255,255,0.92)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
            aria-label={saved ? 'Remove from saved' : 'Save property'}
          >
            <Heart
              size={15}
              fill={saved ? '#FFFFFF' : 'none'}
              stroke={saved ? '#FFFFFF' : '#1A5240'}
            />
          </button>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span
              className="text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full capitalize"
              style={{ background: 'linear-gradient(135deg, #1A5240, #2A7A5E)' }}
            >
              {property.propertyType}
            </span>
            {property.isNew && (
              <span
                className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'rgba(201,163,90,0.9)',
                  color: '#FFFFFF',
                }}
              >
                New
              </span>
            )}
          </div>

          {/* Hover CTA */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Link
              href={`/properties/${property.slug}`}
              className="font-semibold px-6 py-2.5 rounded-xl text-sm transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #C9A35A 0%, #A07E38 100%)',
                color: '#FFFFFF',
                boxShadow: '0 4px 16px rgba(201,163,90,0.4)',
              }}
            >
              View Property
            </Link>
          </div>
        </div>

        {/* Info */}
        <div className="p-6">
          <p
            className="text-2xl font-bold mb-2"
            style={{
              background: 'linear-gradient(135deg, #1A5240 0%, #2A7A5E 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
          >
            {formatPrice(property.price)}
          </p>
          <h3
            className="font-semibold text-xl mb-2 line-clamp-1 transition-colors duration-300 group-hover:text-[#1A5240]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#0F0F0F' }}
          >
            {property.title}
          </h3>
          <div className="flex items-center gap-1.5 text-sm mb-5" style={{ color: '#6B7280' }}>
            <MapPin size={13} className="flex-shrink-0" style={{ color: '#C9A35A' }} />
            <span className="line-clamp-1">{property.city}, {property.state}</span>
          </div>

          {/* Stats */}
          <div
            className="flex items-center gap-5 text-sm pt-4"
            style={{ color: '#6B7280', borderTop: '1px solid rgba(26,82,64,0.08)' }}
          >
            <span className="flex items-center gap-1.5">
              <Bed size={14} style={{ color: '#1A5240' }} />
              {property.bedrooms} Beds
            </span>
            <span className="flex items-center gap-1.5">
              <Bath size={14} style={{ color: '#1A5240' }} />
              {property.bathrooms} Baths
            </span>
            <span className="flex items-center gap-1.5 ml-auto">
              <Maximize2 size={13} style={{ color: '#1A5240' }} />
              {formatArea(property.areaSqft)}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
