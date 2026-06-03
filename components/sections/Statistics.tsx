'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface Stat {
  prefix?: string
  value: number
  suffix: string
  label: string
  description: string
}

const STATS: Stat[] = [
  {
    value: 500,
    suffix: '+',
    label: 'Properties Sold',
    description: 'Across premier global markets',
  },
  {
    prefix: '$',
    value: 2.4,
    suffix: 'B+',
    label: 'Total Sales Volume',
    description: 'In total transaction value',
  },
  {
    value: 15,
    suffix: '+',
    label: 'Years of Excellence',
    description: 'Trusted by elite clientele',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Consistently rated world-class',
  },
]

function useCountUp(target: number, duration: number, active: boolean, decimals = 0) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = parseFloat((eased * target).toFixed(decimals))
      setCount(current)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setCount(target)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [active, target, duration, decimals])

  return count
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const decimals = stat.value % 1 !== 0 ? 1 : 0
  const count = useCountUp(stat.value, 2000, inView, decimals)

  const displayValue = decimals > 0 ? count.toFixed(1) : Math.floor(count).toString()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: "easeOut" }}
      className="relative flex flex-col items-center text-center px-6 py-10 rounded-2xl group cursor-default"
      style={{
        backgroundColor: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(201,163,90,0.15)',
        transition: 'border-color 0.3s, background-color 0.3s',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,163,90,0.45)';
        (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,255,255,0.09)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,163,90,0.15)';
        (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,255,255,0.06)';
      }}
    >
      {/* Corner accents */}
      <span
        className="absolute top-0 left-0 w-8 h-8 pointer-events-none"
        style={{ borderTop: '2px solid rgba(201,163,90,0.5)', borderLeft: '2px solid rgba(201,163,90,0.5)' }}
      />
      <span
        className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none"
        style={{ borderBottom: '2px solid rgba(201,163,90,0.5)', borderRight: '2px solid rgba(201,163,90,0.5)' }}
      />

      {/* Number */}
      <div
        className="mb-1 font-bold leading-none"
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: 'clamp(2.75rem, 6vw, 4rem)',
          background: 'linear-gradient(135deg, #C9A35A 0%, #F5E6B8 50%, #A07E38 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {stat.prefix && stat.prefix}
        {displayValue}
        {stat.suffix}
      </div>

      {/* Shimmer accent line */}
      <div className="relative w-16 h-[2px] my-4 overflow-hidden rounded-full">
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(201,163,90,0.2)' }} />
        <motion.div
          className="absolute inset-y-0"
          style={{
            width: '40%',
            background: 'linear-gradient(90deg, transparent, #C9A35A, transparent)',
          }}
          animate={{ x: ['-100%', '350%'] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            repeatDelay: 1.5,
            ease: 'easeInOut',
            delay: index * 0.4,
          }}
        />
      </div>

      {/* Label */}
      <p
        className="text-base font-semibold mb-1 tracking-wide"
        style={{ color: '#FFFFFF', fontFamily: "'Inter', sans-serif" }}
      >
        {stat.label}
      </p>

      {/* Description */}
      <p
        className="text-sm"
        style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter', sans-serif" }}
      >
        {stat.description}
      </p>
    </motion.div>
  )
}

export default function Statistics() {
  return (
    <section
      className="py-24 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0D2B1D 0%, #1A5240 60%, #0D2B1D 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A35A]" />
            <p className="label-gold text-xs tracking-[0.3em]">Our Track Record</p>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A35A]" />
          </div>
          <h2
            className="font-bold leading-tight"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              color: '#FFFFFF',
            }}
          >
            Numbers That{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, #C9A35A 0%, #F5E6B8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Speak
            </span>
          </h2>
          <div className="mt-5 mx-auto h-[1px] w-24" style={{ background: 'linear-gradient(to right, transparent, #C9A35A, transparent)' }} />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
