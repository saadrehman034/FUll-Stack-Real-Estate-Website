'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Eye } from 'lucide-react'

interface PropertyImage {
  id: number
  src: string
  alt: string
  caption: string
  price: string
  location: string
  span?: boolean
}

const PROPERTY_IMAGES: PropertyImage[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    alt: 'Modern Glass Villa',
    caption: 'Modern Glass Villa',
    price: '$12,500,000',
    location: 'Beverly Hills, CA',
    span: true,
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
    alt: 'Coastal Estate',
    caption: 'Coastal Estate',
    price: '$8,900,000',
    location: 'Malibu, CA',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    alt: 'Contemporary Mansion',
    caption: 'Contemporary Mansion',
    price: '$15,200,000',
    location: 'Manhattan, NY',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    alt: 'Desert Retreat',
    caption: 'Desert Retreat',
    price: '$6,750,000',
    location: 'Scottsdale, AZ',
    span: true,
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    alt: 'Hillside Residence',
    caption: 'Hillside Residence',
    price: '$9,300,000',
    location: 'Hollywood Hills, CA',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    alt: 'Lakefront Estate',
    caption: 'Lakefront Estate',
    price: '$11,100,000',
    location: 'Lake Tahoe, NV',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    alt: 'Mountain Lodge',
    caption: 'Mountain Lodge',
    price: '$7,400,000',
    location: 'Aspen, CO',
    span: true,
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1571055107559-3e67626fa8be?auto=format&fit=crop&w=800&q=80',
    alt: 'Penthouse Suite',
    caption: 'Penthouse Suite',
    price: '$22,800,000',
    location: 'Miami Beach, FL',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    alt: 'Mediterranean Villa',
    caption: 'Mediterranean Villa',
    price: '$5,950,000',
    location: 'Santa Barbara, CA',
  },
]

// ─── Gallery Card ─────────────────────────────────────────────────────────────

interface GalleryCardProps {
  image: PropertyImage
  index: number
  onClick: (image: PropertyImage) => void
}

function GalleryCard({ image, index, onClick }: GalleryCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={
        isInView
          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
          : { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }
      }
      transition={{ duration: 0.75, delay: (index % 4) * 0.12, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-xl cursor-pointer group ${
        image.span ? 'row-span-2' : ''
      }`}
      style={{
        border: '1px solid rgba(99,102,241,0.1)',
        aspectRatio: image.span ? undefined : '4/3',
        minHeight: image.span ? '520px' : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(image)}
      role="button"
      tabIndex={0}
      aria-label={`View ${image.caption}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick(image)}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: 'rgba(10,10,10,0.65)', backdropFilter: 'blur(2px)' }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={hovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium"
          style={{
            backgroundColor: '#6366F1',
            color: '#0F172A',
          }}
        >
          <Eye size={15} />
          View Property
        </motion.div>
        <p className="text-xs font-medium tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.7)' }}>
          {image.location}
        </p>
      </motion.div>

      {/* Price tag */}
      <div
        className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg text-xs font-semibold"
        style={{
          backgroundColor: 'rgba(10,10,10,0.85)',
          color: '#6366F1',
          border: '1px solid rgba(99,102,241,0.25)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {image.price}
      </div>
    </motion.div>
  )
}

// ─── Modal ────────────────────────────────────────────────────────────────────

interface ModalProps {
  images: PropertyImage[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

function Modal({ images, currentIndex, onClose, onPrev, onNext }: ModalProps) {
  const image = images[currentIndex]

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext])

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{ backgroundColor: 'rgba(0,0,0,0.95)' }}
      onClick={onClose}
    >
      {/* Content – stop propagation so clicking image area doesn't close */}
      <motion.div
        className="relative w-full max-w-5xl mx-auto"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 z-10 flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200"
          style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#FFFFFF' }}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Image */}
        <div className="relative w-full rounded-2xl overflow-hidden" style={{ aspectRatio: '16/10' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={image.id}
              className="absolute inset-0"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            </motion.div>
          </AnimatePresence>

          {/* Gradient bottom */}
          <div
            className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}
          />

          {/* Caption */}
          <div className="absolute bottom-5 left-6 right-16">
            <p
              className="text-xl font-semibold"
              style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              {image.caption}
            </p>
            <p className="text-sm mt-0.5" style={{ color: '#6366F1' }}>
              {image.price} &middot; {image.location}
            </p>
          </div>

          {/* Counter */}
          <div
            className="absolute bottom-5 right-5 text-xs font-medium px-2.5 py-1 rounded-full"
            style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: '#94A3B8', backdropFilter: 'blur(8px)' }}
          >
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        {/* Prev / Next */}
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200 hover:scale-110"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#FFFFFF', backdropFilter: 'blur(8px)' }}
          aria-label="Previous image"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200 hover:scale-110"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#FFFFFF', backdropFilter: 'blur(8px)' }}
          aria-label="Next image"
        >
          <ChevronRight size={22} />
        </button>
      </motion.div>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function PropertyShowcase() {
  const [modalIndex, setModalIndex] = useState<number | null>(null)

  const openModal = useCallback((image: PropertyImage) => {
    const idx = PROPERTY_IMAGES.findIndex((p) => p.id === image.id)
    setModalIndex(idx)
  }, [])

  const closeModal = useCallback(() => setModalIndex(null), [])

  const prevImage = useCallback(() => {
    setModalIndex((i) => (i === null ? null : (i - 1 + PROPERTY_IMAGES.length) % PROPERTY_IMAGES.length))
  }, [])

  const nextImage = useCallback(() => {
    setModalIndex((i) => (i === null ? null : (i + 1) % PROPERTY_IMAGES.length))
  }, [])

  return (
    <section className="py-24 px-4" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] mb-4" style={{ color: '#6366F1' }}>
            Gallery
          </p>
          <h2
            className="text-4xl sm:text-5xl font-semibold leading-tight"
            style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Our Finest{' '}
            <span
              className="italic"
              style={{ color: 'transparent', WebkitTextStroke: '1px #6366F1' }}
            >
              Collection
            </span>
          </h2>
          <div
            className="mt-5 mx-auto h-px w-24"
            style={{ background: 'linear-gradient(to right, transparent, #6366F1, transparent)' }}
          />
          <p className="mt-6 max-w-xl mx-auto text-base leading-relaxed" style={{ color: '#94A3B8' }}>
            Each property we represent is a masterpiece of design and craftsmanship, curated for those
            who demand nothing less than extraordinary.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div
          className="columns-1 sm:columns-2 lg:columns-2 gap-5"
          style={{ columnGap: '1.25rem' }}
        >
          {PROPERTY_IMAGES.map((image, index) => (
            <div
              key={image.id}
              className="mb-5 break-inside-avoid"
              style={{ display: 'inline-block', width: '100%' }}
            >
              <GalleryCard image={image} index={index} onClick={openModal} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <a
            href="/properties"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 hover:gap-4"
            style={{
              backgroundColor: 'transparent',
              color: '#6366F1',
              border: '1px solid rgba(99,102,241,0.45)',
            }}
          >
            View All Properties
            <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalIndex !== null && (
          <Modal
            images={PROPERTY_IMAGES}
            currentIndex={modalIndex}
            onClose={closeModal}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
