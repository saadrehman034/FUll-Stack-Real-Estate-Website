'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, MapPin, SlidersHorizontal, X, Bed, Bath,
  Maximize2, Heart, ArrowUpDown, ChevronDown, Home,
} from 'lucide-react'
import type { Property } from '@/types'
import { formatPrice, formatArea } from '@/lib/utils'

// ─── Filter types ────────────────────────────────────────────────────────────

interface Filters {
  location: string
  propertyType: string
  minPrice: number
  maxPrice: number
  minBeds: number
  status: 'all' | 'for-sale' | 'for-rent'
  onlyNew: boolean
}

const EMPTY_FILTERS: Filters = {
  location: '',
  propertyType: 'All',
  minPrice: 0,
  maxPrice: 0,
  minBeds: 0,
  status: 'all',
  onlyNew: false,
}

const PROPERTY_TYPES = ['All', 'Villa', 'Penthouse', 'Mansion', 'Estate', 'Apartment', 'Condominium', 'Townhouse']

const PRICE_PRESETS = [
  { label: 'Any Price', min: 0, max: 0 },
  { label: 'Under $10M', min: 0, max: 10_000_000 },
  { label: '$10M – $20M', min: 10_000_000, max: 20_000_000 },
  { label: '$20M – $35M', min: 20_000_000, max: 35_000_000 },
  { label: '$35M+', min: 35_000_000, max: 0 },
]

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'beds-desc', label: 'Most Bedrooms' },
  { value: 'area-desc', label: 'Largest Area' },
  { value: 'newest', label: 'Newest First' },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseUrlPrice(raw: string): number {
  if (!raw) return 0
  const cleaned = raw.replace(/[^0-9.]/g, '')
  const n = parseFloat(cleaned)
  if (isNaN(n)) return 0
  // treat values < 1000 as millions shorthand: "5" → 5_000_000
  return n < 1_000 ? n * 1_000_000 : n
}

function applyFilters(properties: Property[], filters: Filters): Property[] {
  return properties.filter((p) => {
    // location — match city, state, or full location string
    if (filters.location.trim()) {
      const q = filters.location.toLowerCase()
      const haystack = `${p.city} ${p.state} ${p.location}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }
    // property type
    if (filters.propertyType !== 'All') {
      if (p.propertyType.toLowerCase() !== filters.propertyType.toLowerCase()) return false
    }
    // price
    if (filters.minPrice > 0 && p.price < filters.minPrice) return false
    if (filters.maxPrice > 0 && p.price > filters.maxPrice) return false
    // beds
    if (filters.minBeds > 0 && p.bedrooms < filters.minBeds) return false
    // status
    if (filters.status !== 'all' && p.status !== filters.status) return false
    // new only
    if (filters.onlyNew && !p.isNew) return false
    return true
  })
}

function sortProperties(properties: Property[], sort: string): Property[] {
  const arr = [...properties]
  switch (sort) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price)
    case 'price-desc': return arr.sort((a, b) => b.price - a.price)
    case 'beds-desc': return arr.sort((a, b) => b.bedrooms - a.bedrooms)
    case 'area-desc': return arr.sort((a, b) => b.areaSqft - a.areaSqft)
    case 'newest': return arr.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    default: return arr.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0))
  }
}

function activeFilterCount(f: Filters): number {
  let n = 0
  if (f.location.trim()) n++
  if (f.propertyType !== 'All') n++
  if (f.minPrice > 0 || f.maxPrice > 0) n++
  if (f.minBeds > 0) n++
  if (f.status !== 'all') n++
  if (f.onlyNew) n++
  return n
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function PropertiesPageClient({ properties }: { properties: Property[] }) {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [filters, setFilters] = useState<Filters>(() => {
    const loc = searchParams.get('location') || ''
    const type = searchParams.get('type') || 'All'
    const priceRaw = searchParams.get('price') || ''
    const filterFlag = searchParams.get('filter') || ''
    const minPriceParam = searchParams.get('minPrice') || ''
    const maxPriceParam = searchParams.get('maxPrice') || ''

    // Parse price range from hero text input ("5M", "5000000", "$5M-$10M")
    let minPrice = 0, maxPrice = 0
    if (minPriceParam || maxPriceParam) {
      minPrice = parseUrlPrice(minPriceParam)
      maxPrice = parseUrlPrice(maxPriceParam)
    } else if (priceRaw) {
      const parts = priceRaw.split(/[-–]/).map((p) => p.trim())
      if (parts.length === 2) {
        minPrice = parseUrlPrice(parts[0])
        maxPrice = parseUrlPrice(parts[1])
      } else {
        minPrice = parseUrlPrice(priceRaw)
      }
    }

    const normalizedType = PROPERTY_TYPES.find(
      (t) => t.toLowerCase() === (type || '').toLowerCase()
    ) || 'All'

    return {
      ...EMPTY_FILTERS,
      location: loc,
      propertyType: normalizedType,
      minPrice,
      maxPrice,
      onlyNew: filterFlag === 'new',
    }
  })

  const [sort, setSort] = useState('default')
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [locationInput, setLocationInput] = useState(filters.location)

  // Live results
  const filtered = useMemo(() => sortProperties(applyFilters(properties, filters), sort), [properties, filters, sort])
  const activeCount = useMemo(() => activeFilterCount(filters), [filters])

  // Sync URL when filters change (debounced via useEffect)
  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.location) params.set('location', filters.location)
    if (filters.propertyType !== 'All') params.set('type', filters.propertyType)
    if (filters.minPrice) params.set('minPrice', String(filters.minPrice))
    if (filters.maxPrice) params.set('maxPrice', String(filters.maxPrice))
    if (filters.minBeds) params.set('beds', String(filters.minBeds))
    if (filters.status !== 'all') params.set('status', filters.status)
    if (filters.onlyNew) params.set('filter', 'new')
    const qs = params.toString()
    router.replace(`/properties${qs ? `?${qs}` : ''}`, { scroll: false })
  }, [filters, router])

  const resetFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS)
    setLocationInput('')
  }, [])

  function applyLocation() {
    setFilters((f) => ({ ...f, location: locationInput }))
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF8F4' }}>

      {/* ── Page header ── */}
      <div
        className="pt-28 pb-16 px-4 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B1D 0%, #1A5240 60%, #0D2B1D 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,163,90,0.12) 0%, transparent 70%)' }}
        />
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-10 bg-[#C9A35A]" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: '#C9A35A' }}>Our Portfolio</p>
            <div className="h-px w-10 bg-[#C9A35A]" />
          </div>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Curated Properties
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Each property in our portfolio has been personally vetted to meet the exacting standards our clients expect.
          </p>

          {/* Quick stats */}
          <div className="flex items-center justify-center gap-8 mt-8">
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: '#C9A35A', fontFamily: '"Playfair Display", serif' }}>{properties.length}</p>
              <p className="text-xs uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.5)' }}>Total Listings</p>
            </div>
            <div className="w-px h-8 bg-[rgba(201,163,90,0.3)]" />
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: '#C9A35A', fontFamily: '"Playfair Display", serif' }}>
                {filtered.length}
              </p>
              <p className="text-xs uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.5)' }}>Matching</p>
            </div>
            <div className="w-px h-8 bg-[rgba(201,163,90,0.3)]" />
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: '#C9A35A', fontFamily: '"Playfair Display", serif' }}>
                {properties.filter((p) => p.isNew).length}
              </p>
              <p className="text-xs uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.5)' }}>New Listings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Top bar: search + sort + filter toggle ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Location search */}
          <div
            className="flex items-center gap-2 flex-1 px-4 py-3 rounded-xl bg-white"
            style={{ border: '1.5px solid rgba(26,82,64,0.15)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
          >
            <MapPin size={16} style={{ color: '#1A5240' }} className="flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by city, state, or address…"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && applyLocation()}
              className="bg-transparent text-sm w-full outline-none"
              style={{ color: '#0F0F0F', fontFamily: "'Inter', sans-serif" }}
            />
            {locationInput && (
              <button
                onClick={() => { setLocationInput(''); setFilters((f) => ({ ...f, location: '' })); }}
                className="flex-shrink-0 text-[#6B7280] hover:text-[#0F0F0F] transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <button
            onClick={applyLocation}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #1A5240, #2A7A5E)', boxShadow: '0 4px 12px rgba(26,82,64,0.25)' }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(26,82,64,0.35)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(26,82,64,0.25)'; }}
          >
            <Search size={16} />
            Search
          </button>

          {/* Sort */}
          <div className="relative">
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white cursor-pointer"
              style={{ border: '1.5px solid rgba(26,82,64,0.15)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <ArrowUpDown size={15} style={{ color: '#1A5240' }} />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-sm outline-none appearance-none cursor-pointer bg-transparent pr-5"
                style={{ color: '#0F0F0F', fontFamily: "'Inter', sans-serif" }}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#1A5240' }} />
            </div>
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 relative"
            style={{
              backgroundColor: sidebarOpen ? '#1A5240' : '#FFFFFF',
              color: sidebarOpen ? '#FFFFFF' : '#1A5240',
              border: '1.5px solid #1A5240',
            }}
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeCount > 0 && (
              <span
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-xs font-bold text-white flex items-center justify-center"
                style={{ background: '#C9A35A' }}
              >
                {activeCount}
              </span>
            )}
          </button>
        </div>

        {/* ── Active filter chips ── */}
        <AnimatePresence>
          {activeCount > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2 mb-5 overflow-hidden"
            >
              {filters.location && (
                <FilterChip label={`Location: ${filters.location}`} onRemove={() => { setFilters((f) => ({ ...f, location: '' })); setLocationInput(''); }} />
              )}
              {filters.propertyType !== 'All' && (
                <FilterChip label={`Type: ${filters.propertyType}`} onRemove={() => setFilters((f) => ({ ...f, propertyType: 'All' }))} />
              )}
              {(filters.minPrice > 0 || filters.maxPrice > 0) && (
                <FilterChip
                  label={`Price: ${filters.minPrice > 0 ? formatPrice(filters.minPrice) : ''}${filters.minPrice > 0 && filters.maxPrice > 0 ? ' – ' : ''}${filters.maxPrice > 0 ? formatPrice(filters.maxPrice) : '+'}`}
                  onRemove={() => setFilters((f) => ({ ...f, minPrice: 0, maxPrice: 0 }))}
                />
              )}
              {filters.minBeds > 0 && (
                <FilterChip label={`${filters.minBeds}+ Bedrooms`} onRemove={() => setFilters((f) => ({ ...f, minBeds: 0 }))} />
              )}
              {filters.status !== 'all' && (
                <FilterChip label={filters.status === 'for-sale' ? 'For Sale' : 'For Rent'} onRemove={() => setFilters((f) => ({ ...f, status: 'all' }))} />
              )}
              {filters.onlyNew && (
                <FilterChip label="New Listings Only" onRemove={() => setFilters((f) => ({ ...f, onlyNew: false }))} />
              )}
              <button
                onClick={resetFilters}
                className="text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-200"
                style={{ color: '#DC2626', border: '1px solid rgba(220,38,38,0.3)' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(220,38,38,0.06)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                Clear all
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-7">

          {/* ── Sidebar filters ── */}
          <AnimatePresence>
            {sidebarOpen && (
              <motion.aside
                initial={{ opacity: 0, x: -20, width: 0 }}
                animate={{ opacity: 1, x: 0, width: 280 }}
                exit={{ opacity: 0, x: -20, width: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex-shrink-0 overflow-hidden"
                style={{ minWidth: 280 }}
              >
                <div
                  className="bg-white rounded-2xl p-6 sticky top-24"
                  style={{ border: '1px solid rgba(26,82,64,0.1)', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-base" style={{ color: '#0F0F0F', fontFamily: '"Playfair Display", serif' }}>
                      Refine Results
                    </h3>
                    {activeCount > 0 && (
                      <button
                        onClick={resetFilters}
                        className="text-xs font-semibold transition-colors"
                        style={{ color: '#1A5240' }}
                      >
                        Reset all
                      </button>
                    )}
                  </div>

                  <div className="space-y-7">

                    {/* Property Type */}
                    <FilterSection label="Property Type">
                      <div className="flex flex-wrap gap-2">
                        {PROPERTY_TYPES.map((type) => (
                          <button
                            key={type}
                            onClick={() => setFilters((f) => ({ ...f, propertyType: type }))}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
                            style={{
                              backgroundColor: filters.propertyType === type ? '#1A5240' : 'rgba(26,82,64,0.06)',
                              color: filters.propertyType === type ? '#FFFFFF' : '#1A5240',
                              border: `1px solid ${filters.propertyType === type ? '#1A5240' : 'rgba(26,82,64,0.15)'}`,
                            }}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </FilterSection>

                    {/* Price Range */}
                    <FilterSection label="Price Range">
                      <div className="space-y-2">
                        {PRICE_PRESETS.map((p) => {
                          const active = filters.minPrice === p.min && filters.maxPrice === p.max
                          return (
                            <button
                              key={p.label}
                              onClick={() => setFilters((f) => ({ ...f, minPrice: p.min, maxPrice: p.max }))}
                              className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-150 flex items-center justify-between"
                              style={{
                                backgroundColor: active ? '#1A5240' : 'transparent',
                                color: active ? '#FFFFFF' : '#4B5563',
                              }}
                              onMouseEnter={(e) => { if (!active) e.currentTarget.style.backgroundColor = 'rgba(26,82,64,0.06)'; }}
                              onMouseLeave={(e) => { if (!active) e.currentTarget.style.backgroundColor = 'transparent'; }}
                            >
                              <span>{p.label}</span>
                              {active && <span className="text-xs opacity-70">✓</span>}
                            </button>
                          )
                        })}
                      </div>
                    </FilterSection>

                    {/* Bedrooms */}
                    <FilterSection label="Min. Bedrooms">
                      <div className="flex gap-2">
                        {[0, 3, 4, 5, 6, 7].map((n) => (
                          <button
                            key={n}
                            onClick={() => setFilters((f) => ({ ...f, minBeds: n }))}
                            className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                            style={{
                              backgroundColor: filters.minBeds === n ? '#1A5240' : 'rgba(26,82,64,0.06)',
                              color: filters.minBeds === n ? '#FFFFFF' : '#1A5240',
                              border: `1px solid ${filters.minBeds === n ? '#1A5240' : 'rgba(26,82,64,0.12)'}`,
                            }}
                          >
                            {n === 0 ? 'Any' : `${n}+`}
                          </button>
                        ))}
                      </div>
                    </FilterSection>

                    {/* Status */}
                    <FilterSection label="Listing Status">
                      <div className="flex gap-2">
                        {([['all', 'All'], ['for-sale', 'For Sale'], ['for-rent', 'For Rent']] as const).map(([val, lbl]) => (
                          <button
                            key={val}
                            onClick={() => setFilters((f) => ({ ...f, status: val }))}
                            className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                            style={{
                              backgroundColor: filters.status === val ? '#1A5240' : 'rgba(26,82,64,0.06)',
                              color: filters.status === val ? '#FFFFFF' : '#1A5240',
                              border: `1px solid ${filters.status === val ? '#1A5240' : 'rgba(26,82,64,0.12)'}`,
                            }}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    </FilterSection>

                    {/* New only toggle */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold" style={{ color: '#0F0F0F' }}>New Listings Only</span>
                      <button
                        onClick={() => setFilters((f) => ({ ...f, onlyNew: !f.onlyNew }))}
                        className="relative w-11 h-6 rounded-full transition-all duration-300"
                        style={{ backgroundColor: filters.onlyNew ? '#1A5240' : 'rgba(26,82,64,0.15)' }}
                        aria-label="Toggle new listings only"
                      >
                        <span
                          className="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300"
                          style={{ left: filters.onlyNew ? '24px' : '4px' }}
                        />
                      </button>
                    </div>

                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* ── Results grid ── */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm font-medium" style={{ color: '#6B7280' }}>
                <span className="font-bold text-base" style={{ color: '#0F0F0F' }}>{filtered.length}</span>
                {' '}propert{filtered.length !== 1 ? 'ies' : 'y'} found
                {activeCount > 0 && (
                  <span style={{ color: '#1A5240' }}> · {activeCount} filter{activeCount !== 1 ? 's' : ''} active</span>
                )}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: 'rgba(26,82,64,0.08)' }}
                  >
                    <Home size={28} style={{ color: '#1A5240' }} />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ fontFamily: '"Playfair Display", serif', color: '#0F0F0F' }}
                  >
                    No Properties Found
                  </h3>
                  <p className="text-sm mb-6 max-w-xs" style={{ color: '#6B7280' }}>
                    Try adjusting your filters or search for a different location.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                    style={{ background: 'linear-gradient(135deg, #1A5240, #2A7A5E)' }}
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {filtered.map((property, i) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      index={i}
                      saved={savedIds.has(property.id)}
                      onToggleSave={() =>
                        setSavedIds((prev) => {
                          const next = new Set(prev)
                          next.has(property.id) ? next.delete(property.id) : next.add(property.id)
                          return next
                        })
                      }
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
      style={{ backgroundColor: 'rgba(26,82,64,0.09)', color: '#1A5240', border: '1px solid rgba(26,82,64,0.2)' }}
    >
      {label}
      <button onClick={onRemove} className="hover:text-red-500 transition-colors" aria-label={`Remove ${label} filter`}>
        <X size={11} strokeWidth={2.5} />
      </button>
    </motion.span>
  )
}

function FilterSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: '#6B7280' }}>{label}</p>
      {children}
    </div>
  )
}

function PropertyCard({
  property, index, saved, onToggleSave,
}: {
  property: Property
  index: number
  saved: boolean
  onToggleSave: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4), ease: 'easeOut' }}
    >
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="group bg-white rounded-2xl overflow-hidden"
        style={{
          border: '1px solid rgba(26,82,64,0.08)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(201,163,90,0.2)';
          e.currentTarget.style.borderColor = 'rgba(201,163,90,0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.06)';
          e.currentTarget.style.borderColor = 'rgba(26,82,64,0.08)';
        }}
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-600 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Save */}
          <button
            onClick={(e) => { e.preventDefault(); onToggleSave(); }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-200"
            style={{
              backgroundColor: saved ? '#1A5240' : 'rgba(255,255,255,0.93)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
            aria-label={saved ? 'Remove from saved' : 'Save property'}
          >
            <Heart size={13} fill={saved ? '#FFFFFF' : 'none'} stroke={saved ? '#FFFFFF' : '#1A5240'} />
          </button>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span
              className="text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full capitalize"
              style={{ background: 'linear-gradient(135deg, #1A5240, #2A7A5E)' }}
            >
              {property.propertyType}
            </span>
            {property.isNew && (
              <span className="text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full" style={{ background: 'linear-gradient(135deg, #C9A35A, #A07E38)' }}>
                New
              </span>
            )}
          </div>

          {/* Hover CTA */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <Link
              href={`/properties/${property.slug}`}
              className="font-semibold px-5 py-2 rounded-xl text-sm text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #C9A35A, #A07E38)', boxShadow: '0 4px 14px rgba(201,163,90,0.4)' }}
            >
              View Property
            </Link>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <p
            className="text-xl font-bold mb-1.5"
            style={{
              background: 'linear-gradient(135deg, #1A5240 0%, #2A7A5E 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              fontFamily: '"Playfair Display", serif',
            }}
          >
            {formatPrice(property.price)}
          </p>
          <h3
            className="font-semibold text-base mb-1.5 line-clamp-1 transition-colors duration-200 group-hover:text-[#1A5240]"
            style={{ fontFamily: "'Playfair Display', serif", color: '#0F0F0F' }}
          >
            {property.title}
          </h3>
          <div className="flex items-center gap-1 text-xs mb-4" style={{ color: '#6B7280' }}>
            <MapPin size={11} style={{ color: '#C9A35A' }} className="flex-shrink-0" />
            <span className="line-clamp-1">{property.city}, {property.state}</span>
          </div>
          <div
            className="flex items-center gap-4 text-xs pt-3"
            style={{ color: '#6B7280', borderTop: '1px solid rgba(26,82,64,0.08)' }}
          >
            <span className="flex items-center gap-1"><Bed size={12} style={{ color: '#1A5240' }} />{property.bedrooms} Beds</span>
            <span className="flex items-center gap-1"><Bath size={12} style={{ color: '#1A5240' }} />{property.bathrooms} Baths</span>
            <span className="flex items-center gap-1 ml-auto"><Maximize2 size={11} style={{ color: '#1A5240' }} />{formatArea(property.areaSqft)}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
