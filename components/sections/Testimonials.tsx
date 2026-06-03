'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { motion, type Variants, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef, useCallback } from 'react'

interface Testimonial {
  id: string
  name: string
  role: string
  avatar: string
  content: string
  rating: number
  property: string
}

interface TestimonialsProps {
  testimonials: Testimonial[]
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < rating ? '#C9A35A' : 'transparent'}
          stroke={i < rating ? '#C9A35A' : '#D1D5DB'}
        />
      ))}
    </div>
  )
}

function TestimonialCard({
  testimonial,
  isActive,
}: {
  testimonial: Testimonial
  isActive: boolean
}) {
  return (
    <div
      className="relative flex flex-col h-full rounded-2xl p-8 transition-all duration-500"
      style={{
        backgroundColor: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
        border: `1px solid ${isActive ? 'rgba(201,163,90,0.3)' : 'rgba(26,82,64,0.06)'}`,
        boxShadow: isActive ? '0 20px 48px rgba(0,0,0,0.1), 0 0 0 1px rgba(201,163,90,0.15)' : 'none',
        transform: isActive ? 'scale(1)' : 'scale(0.97)',
        opacity: isActive ? 1 : 0.65,
      }}
    >
      {/* Opening quote */}
      <span
        className="absolute top-5 left-7 select-none leading-none"
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: '5rem',
          color: '#C9A35A',
          opacity: 0.18,
          lineHeight: 1,
        }}
        aria-hidden
      >
        &ldquo;
      </span>

      {/* Rating */}
      <div className="mb-4 mt-4">
        <StarRating rating={testimonial.rating} />
      </div>

      {/* Content */}
      <p
        className="flex-1 text-base leading-relaxed mb-6 relative z-10"
        style={{
          color: '#1A1A1A',
          fontFamily: '"Playfair Display", Georgia, serif',
          fontStyle: 'italic',
        }}
      >
        {testimonial.content}
      </p>

      {/* Property */}
      <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#1A5240' }}>
        {testimonial.property}
      </p>

      {/* Author */}
      <div
        className="flex items-center gap-3 pt-5"
        style={{ borderTop: '1px solid rgba(26,82,64,0.1)' }}
      >
        <div
          className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0"
          style={{ border: '2px solid rgba(201,163,90,0.4)' }}
        >
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            className="object-cover"
            sizes="44px"
          />
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: '#0F0F0F' }}>
            {testimonial.name}
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>
            {testimonial.role}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const total = testimonials.length

  const visibleCount = 3
  const getVisibleIndices = () => {
    const indices: number[] = []
    for (let i = 0; i < visibleCount; i++) {
      indices.push((currentIndex + i) % total)
    }
    return indices
  }

  const goTo = useCallback(
    (idx: number, dir: 1 | -1) => {
      setDirection(dir)
      setCurrentIndex(((idx % total) + total) % total)
    },
    [total]
  )

  const goNext = useCallback(() => goTo(currentIndex + 1, 1), [currentIndex, goTo])
  const goPrev = useCallback(() => goTo(currentIndex - 1, -1), [currentIndex, goTo])

  useEffect(() => {
    if (isPaused) return
    intervalRef.current = setInterval(goNext, 4500)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [goNext, isPaused])

  const slideVariants: Variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  }

  const visibleIndices = getVisibleIndices()

  return (
    <section
      className="py-28 px-4 overflow-hidden"
      style={{ backgroundColor: '#FAF8F4' }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A35A]" />
            <p className="label-accent text-xs tracking-[0.3em]">Testimonials</p>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A35A]" />
          </div>
          <h2
            className="text-4xl sm:text-5xl font-semibold leading-tight"
            style={{ color: '#0F0F0F', fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            What Our{' '}
            <span className="italic" style={{ color: '#1A5240' }}>
              Clients Say
            </span>
          </h2>
          <div className="gold-bar mx-auto mt-5" />
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleIndices.map((idx, position) => (
                <TestimonialCard
                  key={testimonials[idx].id}
                  testimonial={testimonials[idx]}
                  isActive={position === 0}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={goPrev}
            className="flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(26,82,64,0.2)',
              color: '#1A5240',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1A5240';
              e.currentTarget.style.color = '#FFFFFF';
              e.currentTarget.style.borderColor = '#1A5240';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#FFFFFF';
              e.currentTarget.style.color = '#1A5240';
              e.currentTarget.style.borderColor = 'rgba(26,82,64,0.2)';
            }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx, idx > currentIndex ? 1 : -1)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: idx === currentIndex ? '24px' : '8px',
                  height: '8px',
                  backgroundColor: idx === currentIndex ? '#C9A35A' : 'rgba(26,82,64,0.2)',
                }}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            className="flex items-center justify-center w-11 h-11 rounded-full transition-all duration-200"
            style={{
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(26,82,64,0.2)',
              color: '#1A5240',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1A5240';
              e.currentTarget.style.color = '#FFFFFF';
              e.currentTarget.style.borderColor = '#1A5240';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#FFFFFF';
              e.currentTarget.style.color = '#1A5240';
              e.currentTarget.style.borderColor = 'rgba(26,82,64,0.2)';
            }}
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
