'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { MapPin, Home, DollarSign, Maximize2 } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────

type City = 'Beverly Hills' | 'Manhattan' | 'Miami' | 'Aspen' | 'Malibu'

interface PropertyPin {
  id: number
  name: string
  city: City
  address: string
  price: string
  beds: number
  sqft: string
  // Percentage positions on the placeholder map
  x: number
  y: number
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const CITIES: City[] = ['Beverly Hills', 'Manhattan', 'Miami', 'Aspen', 'Malibu']

const CITY_PROPERTY_COUNTS: Record<City, number> = {
  'Beverly Hills': 24,
  Manhattan: 31,
  Miami: 18,
  Aspen: 12,
  Malibu: 19,
}

const PROPERTIES: PropertyPin[] = [
  {
    id: 1,
    name: 'Sunset Manor',
    city: 'Beverly Hills',
    address: '840 Sunset Blvd',
    price: '$12.5M',
    beds: 6,
    sqft: '8,200',
    x: 18,
    y: 42,
  },
  {
    id: 2,
    name: 'Park Avenue Penthouse',
    city: 'Manhattan',
    address: '740 Park Ave',
    price: '$28.9M',
    beds: 5,
    sqft: '6,800',
    x: 72,
    y: 24,
  },
  {
    id: 3,
    name: 'Ocean Drive Residence',
    city: 'Miami',
    address: '1100 Ocean Dr',
    price: '$9.2M',
    beds: 4,
    sqft: '5,400',
    x: 68,
    y: 72,
  },
  {
    id: 4,
    name: 'Alpine Chalet',
    city: 'Aspen',
    address: '305 Mountain Rd',
    price: '$18.4M',
    beds: 7,
    sqft: '11,000',
    x: 32,
    y: 28,
  },
  {
    id: 5,
    name: 'Cliffside Villa',
    city: 'Malibu',
    address: '24800 PCH',
    price: '$7.6M',
    beds: 4,
    sqft: '4,900',
    x: 12,
    y: 63,
  },
  {
    id: 6,
    name: 'Crystal Tower Loft',
    city: 'Manhattan',
    address: '432 W 57th St',
    price: '$15.1M',
    beds: 3,
    sqft: '3,600',
    x: 78,
    y: 38,
  },
]

// Stylized city labels for the map background
const CITY_LABELS = [
  { name: 'Beverly Hills', x: 13, y: 35 },
  { name: 'Manhattan', x: 70, y: 17 },
  { name: 'Miami', x: 64, y: 65 },
  { name: 'Aspen', x: 28, y: 20 },
  { name: 'Malibu', x: 7, y: 55 },
]

// ─── Property Pin ─────────────────────────────────────────────────────────────

interface PinProps {
  pin: PropertyPin
  index: number
  isActive: boolean
  isFiltered: boolean
  onHover: (id: number | null) => void
  hoveredId: number | null
}

function PropertyPinMark({ pin, index, isActive, isFiltered, onHover, hoveredId }: PinProps) {
  const isHovered = hoveredId === pin.id

  if (!isFiltered) return null

  return (
    <motion.div
      className="absolute"
      style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%, -50%)' }}
      initial={{ opacity: 0, scale: 0, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0, y: -10 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
    >
      {/* Pulse ring */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundColor: 'rgba(99,102,241,0.3)',
            width: 28,
            height: 28,
            top: '50%',
            left: '50%',
            translate: '-50% -50%',
          }}
          animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
        />
      )}

      {/* Pin dot */}
      <motion.button
        className="relative flex items-center justify-center w-5 h-5 rounded-full cursor-pointer z-10 focus:outline-none"
        style={{
          backgroundColor: isHovered ? '#6366F1' : isActive ? '#6366F1' : 'rgba(99,102,241,0.5)',
          boxShadow: isHovered
            ? '0 0 0 3px rgba(99,102,241,0.35), 0 4px 16px rgba(99,102,241,0.5)'
            : '0 0 0 2px rgba(99,102,241,0.2)',
        }}
        animate={{ scale: isHovered ? 1.25 : 1 }}
        transition={{ duration: 0.2 }}
        onMouseEnter={() => onHover(pin.id)}
        onMouseLeave={() => onHover(null)}
        aria-label={`${pin.name} — ${pin.price}`}
      >
        <MapPin size={10} style={{ color: '#0F172A' }} />
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              bottom: '130%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 200,
            }}
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="rounded-xl p-3"
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid rgba(99,102,241,0.25)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
              }}
            >
              <p
                className="text-sm font-semibold leading-tight mb-1"
                style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                {pin.name}
              </p>
              <p className="text-xs mb-2" style={{ color: '#94A3B8' }}>{pin.address}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold" style={{ color: '#6366F1' }}>{pin.price}</span>
                <span className="text-xs" style={{ color: '#94A3B8' }}>{pin.beds} bed · {pin.sqft} sqft</span>
              </div>
            </div>
            {/* Arrow */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-0 h-0"
              style={{
                borderLeft: '6px solid transparent',
                borderRight: '6px solid transparent',
                borderTop: '6px solid rgba(99,102,241,0.25)',
                bottom: '-6px',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Map Placeholder ──────────────────────────────────────────────────────────

function MapPlaceholder({
  activeCity,
  filteredProperties,
}: {
  activeCity: City | null
  filteredProperties: PropertyPin[]
}) {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const filteredIds = new Set(filteredProperties.map((p) => p.id))

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        height: 520,
        backgroundColor: '#0D0D0D',
        border: '1px solid rgba(99,102,241,0.12)',
        // Subtle dark grid
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px),
          linear-gradient(rgba(99,102,241,0.015) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.015) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px, 80px 80px, 20px 20px, 20px 20px',
      }}
    >
      {/* Radial glow at center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(99,102,241,0.04) 0%, transparent 70%)',
        }}
      />

      {/* City labels */}
      {CITY_LABELS.map((label) => (
        <div
          key={label.name}
          className="absolute pointer-events-none select-none"
          style={{
            left: `${label.x}%`,
            top: `${label.y}%`,
          }}
        >
          <p
            className="text-xs font-medium uppercase tracking-[0.2em] whitespace-nowrap"
            style={{
              color:
                activeCity === label.name
                  ? 'rgba(99,102,241,0.7)'
                  : 'rgba(255,255,255,0.1)',
              transition: 'color 0.4s ease',
            }}
          >
            {label.name}
          </p>
          <div
            className="mt-0.5 h-px w-full"
            style={{
              background:
                activeCity === label.name
                  ? 'rgba(99,102,241,0.4)'
                  : 'rgba(255,255,255,0.06)',
              transition: 'background 0.4s ease',
            }}
          />
        </div>
      ))}

      {/* Coordinate lines (decorative) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(99,102,241,0.06)" strokeWidth="1" strokeDasharray="4 8" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(99,102,241,0.06)" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="50%" cy="50%" r="120" stroke="rgba(99,102,241,0.04)" strokeWidth="1" fill="none" />
        <circle cx="50%" cy="50%" r="220" stroke="rgba(99,102,241,0.03)" strokeWidth="1" fill="none" />
      </svg>

      {/* Property pins */}
      <AnimatePresence>
        {PROPERTIES.map((pin, index) => (
          <PropertyPinMark
            key={pin.id}
            pin={pin}
            index={index}
            isActive={activeCity === pin.city}
            isFiltered={filteredIds.has(pin.id)}
            onHover={setHoveredId}
            hoveredId={hoveredId}
          />
        ))}
      </AnimatePresence>

      {/* Compass rose */}
      <div
        className="absolute bottom-4 right-4 flex flex-col items-center pointer-events-none select-none opacity-30"
        aria-hidden
      >
        <p className="text-xs font-bold mb-0.5" style={{ color: '#6366F1', fontSize: 9 }}>N</p>
        <div className="w-px h-5" style={{ backgroundColor: '#6366F1' }} />
        <div
          className="w-2 h-2 rotate-45 -mt-1"
          style={{ backgroundColor: '#6366F1', clipPath: 'polygon(50% 0%, 100% 100%, 50% 70%, 0% 100%)' }}
        />
      </div>

      {/* Legend */}
      <div
        className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
        style={{
          backgroundColor: 'rgba(10,10,10,0.85)',
          border: '1px solid rgba(99,102,241,0.15)',
          color: '#94A3B8',
          backdropFilter: 'blur(8px)',
        }}
      >
        <span
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: '#6366F1' }}
        />
        {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} shown
      </div>
    </div>
  )
}

// ─── Location List Item ───────────────────────────────────────────────────────

function LocationItem({
  city,
  count,
  isActive,
  onClick,
  index,
}: {
  city: City
  count: number
  isActive: boolean
  onClick: () => void
  index: number
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      onClick={onClick}
      className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-left transition-all duration-250 group"
      style={{
        backgroundColor: isActive ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.025)',
        border: `1px solid ${isActive ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.06)'}`,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-250"
          style={{ backgroundColor: isActive ? '#6366F1' : 'rgba(255,255,255,0.2)' }}
        />
        <span
          className="text-sm font-medium transition-colors duration-250"
          style={{ color: isActive ? '#FFFFFF' : '#94A3B8' }}
        >
          {city}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full transition-all duration-250"
          style={{
            backgroundColor: isActive ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.06)',
            color: isActive ? '#6366F1' : '#94A3B8',
          }}
        >
          {count}
        </span>
        <motion.div
          animate={{ x: isActive ? 4 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <MapPin size={13} style={{ color: isActive ? '#6366F1' : 'rgba(255,255,255,0.2)' }} />
        </motion.div>
      </div>
    </motion.button>
  )
}

// ─── Stats Row ────────────────────────────────────────────────────────────────

function QuickStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-xl"
      style={{ backgroundColor: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div
        className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
        style={{ backgroundColor: 'rgba(99,102,241,0.12)' }}
      >
        {icon}
      </div>
      <div>
        <p className="text-xs" style={{ color: '#94A3B8' }}>{label}</p>
        <p className="text-sm font-semibold" style={{ color: '#FFFFFF' }}>{value}</p>
      </div>
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function InteractiveMap() {
  const [activeCity, setActiveCity] = useState<City | null>(null)

  const filteredProperties =
    activeCity === null
      ? PROPERTIES
      : PROPERTIES.filter((p) => p.city === activeCity)

  const totalListings = Object.values(CITY_PROPERTY_COUNTS).reduce((a, b) => a + b, 0)

  const handleCityClick = (city: City) => {
    setActiveCity((prev) => (prev === city ? null : city))
  }

  return (
    <section className="py-24 px-4" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] mb-4" style={{ color: '#6366F1' }}>
            Prime Locations
          </p>
          <h2
            className="text-4xl sm:text-5xl font-semibold leading-tight"
            style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Find Your Perfect{' '}
            <span
              className="italic"
              style={{ color: 'transparent', WebkitTextStroke: '1px #6366F1' }}
            >
              Location
            </span>
          </h2>
          <div
            className="mt-5 mx-auto h-px w-24"
            style={{ background: 'linear-gradient(to right, transparent, #6366F1, transparent)' }}
          />
          <p className="mt-5 max-w-lg mx-auto text-sm leading-7" style={{ color: '#94A3B8' }}>
            From the sun-drenched canyons of Malibu to the storied towers of Manhattan — we hold the keys to the world&apos;s most coveted addresses.
          </p>
        </motion.div>

        {/* City filter chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2.5 justify-center mb-12"
        >
          <button
            onClick={() => setActiveCity(null)}
            className="px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-250"
            style={{
              backgroundColor: activeCity === null ? '#6366F1' : 'rgba(255,255,255,0.05)',
              color: activeCity === null ? '#0F172A' : '#94A3B8',
              border: `1px solid ${activeCity === null ? '#6366F1' : 'rgba(255,255,255,0.1)'}`,
            }}
          >
            All Cities
          </button>
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => handleCityClick(city)}
              className="px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-250"
              style={{
                backgroundColor: activeCity === city ? '#6366F1' : 'rgba(255,255,255,0.05)',
                color: activeCity === city ? '#0F172A' : '#94A3B8',
                border: `1px solid ${activeCity === city ? '#6366F1' : 'rgba(255,255,255,0.1)'}`,
              }}
            >
              {city}
            </button>
          ))}
        </motion.div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left panel (40%) */}
          <div className="w-full lg:w-2/5 flex flex-col gap-4">

            {/* Locations list */}
            <div
              className="rounded-2xl p-5 flex flex-col gap-2.5"
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid rgba(99,102,241,0.1)',
              }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] mb-2" style={{ color: '#6366F1' }}>
                Markets
              </p>
              {CITIES.map((city, index) => (
                <LocationItem
                  key={city}
                  city={city}
                  count={CITY_PROPERTY_COUNTS[city]}
                  isActive={activeCity === city}
                  onClick={() => handleCityClick(city)}
                  index={index}
                />
              ))}
            </div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="rounded-2xl p-5"
              style={{
                backgroundColor: '#1E293B',
                border: '1px solid rgba(99,102,241,0.1)',
              }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] mb-3" style={{ color: '#6366F1' }}>
                Portfolio Overview
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                <QuickStat
                  icon={<Home size={15} style={{ color: '#6366F1' }} />}
                  label="Total Listings"
                  value={`${totalListings} Properties`}
                />
                <QuickStat
                  icon={<DollarSign size={15} style={{ color: '#6366F1' }} />}
                  label="Avg. Price"
                  value="$11.2M"
                />
                <QuickStat
                  icon={<Maximize2 size={15} style={{ color: '#6366F1' }} />}
                  label="Avg. Size"
                  value="7,400 sqft"
                />
              </div>
            </motion.div>
          </div>

          {/* Right panel (60%) — Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-3/5"
          >
            <MapPlaceholder
              activeCity={activeCity}
              filteredProperties={filteredProperties}
            />

            {/* Selected city detail */}
            <AnimatePresence mode="wait">
              {activeCity && (
                <motion.div
                  key={activeCity}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 p-4 rounded-xl flex items-center justify-between"
                  style={{
                    backgroundColor: 'rgba(99,102,241,0.07)',
                    border: '1px solid rgba(99,102,241,0.2)',
                  }}
                >
                  <div>
                    <p
                      className="text-base font-semibold"
                      style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
                    >
                      {activeCity}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>
                      {CITY_PROPERTY_COUNTS[activeCity]} exclusive listings available
                    </p>
                  </div>
                  <a
                    href={`/properties?city=${encodeURIComponent(activeCity)}`}
                    className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 hover:gap-2.5"
                    style={{
                      backgroundColor: '#6366F1',
                      color: '#0F172A',
                    }}
                  >
                    Explore
                    <MapPin size={12} />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
