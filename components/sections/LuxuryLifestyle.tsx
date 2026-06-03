'use client'

import Image from 'next/image'
import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  type Variants,
} from 'framer-motion'
import { ArrowRight } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Story {
  id: number
  eyebrow: string
  headline: string
  headlineAccent: string
  body: string
  link: string
  image: string
  imageAlt: string
  imageRight: boolean
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const STORIES: Story[] = [
  {
    id: 1,
    eyebrow: 'Living Philosophy',
    headline: 'The Art of',
    headlineAccent: 'Living',
    body: 'True luxury is not measured in square footage alone. It is woven into every texture, every sightline, every moment of quiet contemplation by a sun-drenched pool. Our estates are designed to transform the act of living into a perpetual source of wonder and refined pleasure.',
    link: '/lifestyle/art-of-living',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Luxury interior living room',
    imageRight: false,
  },
  {
    id: 2,
    eyebrow: 'Architecture & Space',
    headline: 'Beyond',
    headlineAccent: 'Four Walls',
    body: 'Architecture is the silent biography of those who inhabit it. Each property in our portfolio tells a story of vision, precision, and the relentless pursuit of beauty. From sweeping ocean terraces to private vineyard retreats, these homes extend your sense of self into the landscape itself.',
    link: '/lifestyle/beyond-four-walls',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Architectural masterpiece exterior',
    imageRight: true,
  },
  {
    id: 3,
    eyebrow: 'Interior Excellence',
    headline: 'Curated',
    headlineAccent: 'Perfection',
    body: 'Every room is a considered composition. We partner with the world\'s most celebrated interior architects and artisans to ensure that each home we represent achieves a flawless harmony between the built environment and the life lived within it. This is not decoration — it is a declaration.',
    link: '/lifestyle/curated-perfection',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Curated luxury interior details',
    imageRight: false,
  },
]

// ─── Parallax Image Panel ─────────────────────────────────────────────────────

function ParallaxImage({
  src,
  alt,
  imageRight,
}: {
  src: string
  alt: string
  imageRight: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  // Subtle parallax: image moves 60px over the full scroll range
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <motion.div
      ref={containerRef}
      className={`relative w-full lg:w-1/2 overflow-hidden rounded-2xl ${
        imageRight ? 'lg:order-2' : 'lg:order-1'
      }`}
      style={{ minHeight: '520px', border: '1px solid rgba(99,102,241,0.08)' }}
    >
      <motion.div className="absolute inset-0 w-full h-[116%] -top-[8%]" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </motion.div>
      {/* Decorative gold corner accent */}
      <div
        className="absolute top-4 left-4 w-12 h-12 pointer-events-none"
        style={{
          borderTop: '2px solid rgba(99,102,241,0.5)',
          borderLeft: '2px solid rgba(99,102,241,0.5)',
        }}
      />
      <div
        className="absolute bottom-4 right-4 w-12 h-12 pointer-events-none"
        style={{
          borderBottom: '2px solid rgba(99,102,241,0.5)',
          borderRight: '2px solid rgba(99,102,241,0.5)',
        }}
      />
    </motion.div>
  )
}

// ─── Text Panel ───────────────────────────────────────────────────────────────

function TextPanel({
  story,
  imageRight,
}: {
  story: Story
  imageRight: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }

  const lineVariants: Variants = {
    hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
    visible: {
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      transition: { duration: 0.75, ease: "easeOut" },
    },
  }

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: 'easeOut' },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`flex flex-col justify-center w-full lg:w-1/2 px-0 lg:px-12 ${
        imageRight ? 'lg:order-1' : 'lg:order-2'
      }`}
    >
      {/* Eyebrow */}
      <motion.p
        variants={lineVariants}
        className="text-xs font-medium uppercase tracking-[0.3em] mb-5"
        style={{ color: '#6366F1' }}
      >
        {story.eyebrow}
      </motion.p>

      {/* Headline */}
      <motion.h3
        variants={fadeUp}
        className="text-4xl sm:text-5xl xl:text-6xl font-semibold leading-tight mb-6"
        style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
      >
        {story.headline}{' '}
        <span
          className="italic block"
          style={{ color: 'transparent', WebkitTextStroke: '1.5px #6366F1' }}
        >
          {story.headlineAccent}
        </span>
      </motion.h3>

      {/* Divider */}
      <motion.div
        variants={lineVariants}
        className="h-px w-16 mb-7"
        style={{ backgroundColor: 'rgba(99,102,241,0.4)' }}
      />

      {/* Body */}
      <motion.p
        variants={fadeUp}
        className="text-base leading-8 mb-9"
        style={{ color: '#94A3B8', maxWidth: '42ch' }}
      >
        {story.body}
      </motion.p>

      {/* Link */}
      <motion.a
        variants={fadeUp}
        href={story.link}
        className="group inline-flex items-center gap-3 text-sm font-medium tracking-wide self-start"
        style={{ color: '#6366F1' }}
      >
        <span className="relative">
          Explore More
          <span
            className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-400"
            style={{ backgroundColor: '#6366F1' }}
          />
        </span>
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-2"
        />
      </motion.a>
    </motion.div>
  )
}

// ─── Story Row ────────────────────────────────────────────────────────────────

function StoryRow({ story }: { story: Story }) {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-16 py-16 xl:py-20">
      <ParallaxImage
        src={story.image}
        alt={story.imageAlt}
        imageRight={story.imageRight}
      />
      <TextPanel story={story} imageRight={story.imageRight} />
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function LuxuryLifestyle() {
  return (
    <section className="py-20 px-4 overflow-hidden" style={{ backgroundColor: '#1E293B' }}>
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-4 text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] mb-4" style={{ color: '#6366F1' }}>
            The Prestige Life
          </p>
          <h2
            className="text-4xl sm:text-5xl font-semibold leading-tight"
            style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            A Life{' '}
            <span
              className="italic"
              style={{ color: 'transparent', WebkitTextStroke: '1px #6366F1' }}
            >
              Extraordinary
            </span>
          </h2>
          <div
            className="mt-5 mx-auto h-px w-24"
            style={{ background: 'linear-gradient(to right, transparent, #6366F1, transparent)' }}
          />
        </motion.div>

        {/* Story rows with separators */}
        <div>
          {STORIES.map((story, index) => (
            <div key={story.id}>
              <StoryRow story={story} />
              {index < STORIES.length - 1 && (
                <div
                  className="h-px w-full"
                  style={{ background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.12), transparent)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
