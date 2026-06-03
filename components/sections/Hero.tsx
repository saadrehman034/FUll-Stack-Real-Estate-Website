'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, ChevronDown, Search, Home } from 'lucide-react'
import { ButtonColorful } from '@/components/ui/button-colorful'

const STATS = [
  { value: '500+', label: 'Properties' },
  { value: '$2.4B+', label: 'In Sales' },
  { value: '15+', label: 'Years' },
  { value: '98%', label: 'Client Satisfaction' },
]

const PROPERTY_TYPES = [
  'All Types',
  'Villa',
  'Penthouse',
  'Estate',
  'Mansion',
  'Townhouse',
  'Condominium',
]

const headingWords = [
  { text: 'Where', gold: false },
  { text: 'Luxury', gold: false },
  { text: 'Meets', gold: true },
  { text: 'Legacy', gold: true },
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const [propertyType, setPropertyType] = useState('All Types')
  const [location, setLocation] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [typeOpen, setTypeOpen] = useState(false)

  function handleSearch() {
    const params = new URLSearchParams()
    if (location.trim()) params.set('location', location.trim())
    if (propertyType !== 'All Types') params.set('type', propertyType)
    if (priceRange.trim()) params.set('price', priceRange.trim())
    const query = params.toString()
    router.push(`/properties${query ? `?${query}` : ''}`)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSearch()
  }

  const fadeInDown = {
    hidden: { opacity: 0, y: -24 },
    visible: { opacity: 1, y: 0 },
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      {/* Hero image — next/image with priority: preloaded in <head>, served as WebP/AVIF */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury estate aerial view"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Dark cinematic overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      {/* Decorative gold radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,163,90,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[3] w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center pt-32 pb-24">

        {/* Badge */}
        <motion.div
          variants={fadeInDown}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
          style={{
            border: '1px solid rgba(201,163,90,0.45)',
            backgroundColor: 'rgba(201,163,90,0.1)',
          }}
        >
          <Home size={13} color="#C9A35A" />
          <span
            className="text-xs font-semibold tracking-[0.35em] uppercase"
            style={{ color: '#E0C07A', fontFamily: "'Inter', sans-serif" }}
          >
            Luxury Real Estate
          </span>
        </motion.div>

        {/* Heading */}
        <h1
          className="font-bold leading-[1.05] mb-6"
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            maxWidth: '14ch',
          }}
        >
          <span className="flex flex-wrap justify-center gap-x-5 mb-1">
            {headingWords.slice(0, 2).map((w, i) => (
              <motion.span
                key={w.text}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                style={{ color: '#FFFFFF', display: 'inline-block' }}
              >
                {w.text}
              </motion.span>
            ))}
          </span>
          <span className="flex flex-wrap justify-center gap-x-5">
            {headingWords.slice(2).map((w, i) => (
              <motion.span
                key={w.text}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, #C9A35A 0%, #F5E6B8 50%, #C9A35A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {w.text}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subtext */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
          className="text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl"
          style={{ color: 'rgba(255,255,255,0.75)', fontFamily: "'Inter', sans-serif" }}
        >
          Discover the world&apos;s most prestigious properties, curated for the most discerning clientele.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, delay: 0.7, ease: "easeOut" }}
          className="w-full max-w-4xl"
        >
          <div
            className="flex flex-col sm:flex-row items-stretch gap-0 rounded-xl overflow-visible shadow-2xl"
            style={{
              backgroundColor: 'rgba(255,255,255,0.97)',
              border: '1px solid rgba(201,163,90,0.3)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,163,90,0.15)',
            }}
          >
            {/* Location */}
            <div
              className="flex items-center gap-3 flex-1 px-5 py-4"
              style={{ borderRight: '1px solid rgba(26,82,64,0.1)' }}
            >
              <MapPin size={18} color="#1A5240" className="flex-shrink-0" />
              <input
                type="text"
                placeholder="Location or City"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent outline-none w-full text-sm placeholder-[#9CA3AF]"
                style={{ color: '#0F0F0F', fontFamily: "'Inter', sans-serif" }}
              />
            </div>

            {/* Property Type */}
            <div
              className="relative flex-shrink-0"
              style={{ borderRight: '1px solid rgba(26,82,64,0.1)' }}
            >
              <button
                onClick={() => setTypeOpen((v) => !v)}
                className="flex items-center gap-2 px-5 py-4 w-full sm:w-44 text-sm"
                style={{
                  color: propertyType === 'All Types' ? '#9CA3AF' : '#0F0F0F',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                <Home size={16} color="#1A5240" className="flex-shrink-0" />
                <span className="flex-1 text-left truncate">{propertyType}</span>
                <ChevronDown
                  size={16}
                  color="#1A5240"
                  className="flex-shrink-0 transition-transform duration-200"
                  style={{ transform: typeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              {typeOpen && (
                <div
                  className="absolute top-full left-0 right-0 z-50 mt-1 rounded-lg overflow-hidden"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(26,82,64,0.15)',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.15)',
                  }}
                >
                  {PROPERTY_TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => { setPropertyType(type); setTypeOpen(false); }}
                      className="block w-full text-left px-4 py-2.5 text-sm transition-colors duration-150"
                      style={{
                        color: type === propertyType ? '#1A5240' : '#4B5563',
                        backgroundColor: type === propertyType ? 'rgba(26,82,64,0.06)' : 'transparent',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: type === propertyType ? '600' : '400',
                      }}
                      onMouseEnter={(e) => { if (type !== propertyType) e.currentTarget.style.backgroundColor = 'rgba(26,82,64,0.04)'; }}
                      onMouseLeave={(e) => { if (type !== propertyType) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price Range */}
            <div
              className="flex items-center gap-3 flex-1 px-5 py-4"
              style={{ borderRight: '1px solid rgba(26,82,64,0.1)' }}
            >
              <span className="text-sm flex-shrink-0 font-semibold" style={{ color: '#C9A35A' }}>$</span>
              <input
                type="text"
                placeholder="Price Range"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent outline-none w-full text-sm placeholder-[#9CA3AF]"
                style={{ color: '#0F0F0F', fontFamily: "'Inter', sans-serif" }}
              />
            </div>

            {/* Search Button — ButtonColorful with forest gradient */}
            <ButtonColorful
              onClick={handleSearch}
              label="Search"
              variant="forest"
              className="flex-shrink-0 rounded-none sm:rounded-r-xl h-full px-7 text-sm tracking-wider uppercase"
              style={{ minWidth: '130px', borderRadius: undefined }}
            />
          </div>
        </motion.div>

        {/* Quick filters */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, delay: 0.85, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-3 mt-5"
        >
          {['Beverly Hills', 'Manhattan', 'Malibu', 'Miami Beach', 'Aspen'].map((city) => (
            <button
              key={city}
              onClick={() => { setLocation(city); router.push(`/properties?location=${encodeURIComponent(city)}`); }}
              className="px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200"
              style={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(201,163,90,0.35)',
                color: 'rgba(255,255,255,0.8)',
                fontFamily: "'Inter', sans-serif",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(201,163,90,0.2)';
                e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
              }}
            >
              {city}
            </button>
          ))}
        </motion.div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-14">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.9 + i * 0.1, ease: "easeOut" }}
              className="flex flex-col items-center gap-1"
            >
              <span
                className="text-2xl font-bold"
                style={{
                  background: 'linear-gradient(135deg, #C9A35A 0%, #E0C07A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontFamily: '"Playfair Display", Georgia, serif',
                }}
              >
                {stat.value}
              </span>
              <span
                className="text-xs tracking-[0.2em] uppercase"
                style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom vignette — blends into the page background */}
      <div
        className="absolute bottom-0 left-0 right-0 h-56 z-[3] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #FAF8F4 0%, rgba(250,248,244,0.6) 40%, transparent 100%)',
        }}
      />
    </section>
  )
}
