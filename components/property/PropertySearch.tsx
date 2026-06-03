'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, ChevronDown, Search, SlidersHorizontal } from 'lucide-react'

interface SearchFilters {
  location: string
  minPrice: number
  maxPrice: number
  bedrooms: number | null
  propertyType: string
  status: 'for-sale' | 'for-rent' | 'all'
}

interface PropertySearchProps {
  onSearch?: (filters: SearchFilters) => void
  compact?: boolean
}

const PROPERTY_TYPES = ['All Types', 'Villa', 'Penthouse', 'Mansion', 'Estate', 'Apartment']
const BEDROOM_OPTIONS = [1, 2, 3, 4, 5]
const PRICE_PRESETS = [
  { label: 'Any', min: 0, max: 0 },
  { label: '$1M – $5M', min: 1_000_000, max: 5_000_000 },
  { label: '$5M – $15M', min: 5_000_000, max: 15_000_000 },
  { label: '$15M – $30M', min: 15_000_000, max: 30_000_000 },
  { label: '$30M+', min: 30_000_000, max: 0 },
]

const defaultFilters: SearchFilters = {
  location: '',
  minPrice: 0,
  maxPrice: 0,
  bedrooms: null,
  propertyType: 'All Types',
  status: 'all',
}

export default function PropertySearch({ onSearch, compact = false }: PropertySearchProps) {
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters)
  const [showFull, setShowFull] = useState(!compact)

  const handleSearch = () => {
    onSearch?.(filters)
  }

  const reset = () => setFilters(defaultFilters)

  if (compact) {
    return (
      <div className="glass rounded-2xl p-3 flex flex-col sm:flex-row gap-3">
        {/* Location */}
        <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3 flex-1">
          <MapPin size={16} className="text-[#6366F1] shrink-0" />
          <input
            type="text"
            placeholder="Location, city, or address"
            value={filters.location}
            onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))}
            className="bg-transparent text-white placeholder-[#94A3B8] text-sm w-full outline-none"
          />
        </div>

        {/* Type */}
        <div className="relative flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3 min-w-[160px]">
          <select
            value={filters.propertyType}
            onChange={(e) => setFilters((f) => ({ ...f, propertyType: e.target.value }))}
            className="bg-transparent text-white text-sm w-full outline-none appearance-none cursor-pointer"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t} className="bg-[#111]">
                {t}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="text-[#6366F1] pointer-events-none absolute right-4" />
        </div>

        {/* Search button */}
        <button
          onClick={handleSearch}
          className="bg-[#6366F1] hover:bg-[#818CF8] text-white font-semibold px-8 py-3 rounded-xl transition-colors flex items-center gap-2 justify-center whitespace-nowrap"
        >
          <Search size={16} />
          Search
        </button>

        {/* Advanced toggle */}
        <button
          onClick={() => setShowFull(!showFull)}
          className="border border-[#6366F1]/30 hover:border-[#6366F1] text-[#6366F1] px-4 py-3 rounded-xl transition-colors flex items-center gap-2"
          title="Advanced filters"
        >
          <SlidersHorizontal size={16} />
        </button>

        <AnimatePresence>
          {showFull && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full overflow-hidden"
            >
              <FullFilters filters={filters} setFilters={setFilters} onSearch={handleSearch} reset={reset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <div className="bg-[#1E293B] border border-[#6366F1]/15 rounded-2xl p-8">
      <h3
        className="text-white text-xl font-semibold mb-6"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        Find Your Property
      </h3>
      <FullFilters filters={filters} setFilters={setFilters} onSearch={handleSearch} reset={reset} />
    </div>
  )
}

function FullFilters({
  filters,
  setFilters,
  onSearch,
  reset,
}: {
  filters: SearchFilters
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>
  onSearch: () => void
  reset: () => void
}) {
  return (
    <div className="space-y-6 pt-4">
      {/* Location */}
      <div>
        <label className="label-accent block mb-2">Location</label>
        <div className="flex items-center gap-2 border border-[#6366F1]/20 focus-within:border-[#6366F1]/50 rounded-xl px-4 py-3 transition-colors">
          <MapPin size={16} className="text-[#6366F1] shrink-0" />
          <input
            type="text"
            placeholder="Beverly Hills, Manhattan, Miami..."
            value={filters.location}
            onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))}
            className="bg-transparent text-white placeholder-[#94A3B8] text-sm w-full outline-none"
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="label-accent block mb-2">Status</label>
        <div className="flex gap-3">
          {(['all', 'for-sale', 'for-rent'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilters((f) => ({ ...f, status: s }))}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium capitalize transition-all duration-200 border ${
                filters.status === s
                  ? 'bg-[#6366F1] text-white border-[#6366F1]'
                  : 'border-[#6366F1]/20 text-[#94A3B8] hover:border-[#6366F1]/40 hover:text-white'
              }`}
            >
              {s === 'all' ? 'All' : s === 'for-sale' ? 'For Sale' : 'For Rent'}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div>
        <label className="label-accent block mb-2">Property Type</label>
        <div className="relative">
          <select
            value={filters.propertyType}
            onChange={(e) => setFilters((f) => ({ ...f, propertyType: e.target.value }))}
            className="w-full bg-transparent border border-[#6366F1]/20 hover:border-[#6366F1]/40 text-white rounded-xl px-4 py-3 outline-none appearance-none cursor-pointer text-sm"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t} className="bg-[#111] text-white">
                {t}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="text-[#6366F1] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <label className="label-accent block mb-2">Bedrooms</label>
        <div className="flex gap-2">
          <button
            onClick={() => setFilters((f) => ({ ...f, bedrooms: null }))}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
              filters.bedrooms === null
                ? 'bg-[#6366F1] text-white border-[#6366F1]'
                : 'border-[#6366F1]/20 text-[#94A3B8] hover:border-[#6366F1]/40 hover:text-white'
            }`}
          >
            Any
          </button>
          {BEDROOM_OPTIONS.map((n) => (
            <button
              key={n}
              onClick={() => setFilters((f) => ({ ...f, bedrooms: n }))}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                filters.bedrooms === n
                  ? 'bg-[#6366F1] text-white border-[#6366F1]'
                  : 'border-[#6366F1]/20 text-[#94A3B8] hover:border-[#6366F1]/40 hover:text-white'
              }`}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="label-accent block mb-2">Price Range</label>
        <div className="flex flex-wrap gap-2">
          {PRICE_PRESETS.map((p) => {
            const isActive = filters.minPrice === p.min && filters.maxPrice === p.max
            return (
              <button
                key={p.label}
                onClick={() => setFilters((f) => ({ ...f, minPrice: p.min, maxPrice: p.max }))}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#6366F1] text-white border-[#6366F1]'
                    : 'border-[#6366F1]/20 text-[#94A3B8] hover:border-[#6366F1]/40 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-2">
        <button
          onClick={onSearch}
          className="flex-1 bg-[#6366F1] hover:bg-[#818CF8] text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <Search size={16} />
          Search Properties
        </button>
        <button
          onClick={reset}
          className="text-[#94A3B8] hover:text-white transition-colors text-sm px-4"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
