'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Phone, Mail, ChevronRight } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'
import { useState } from 'react'
import { ButtonColorful } from '@/components/ui/button-colorful'

interface Agent {
  id: string
  name: string
  title: string
  photo: string
  phone: string
  email: string
  bio: string
  salesCount: number
  listings: number
}

interface AgentTeamProps {
  agents: Agent[]
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

function AgentCard({ agent }: { agent: Agent }) {
  const [hovered, setHovered] = useState(false)
  const [contactReveal, setContactReveal] = useState<'phone' | 'email' | null>(null)

  function handlePhone() {
    if (contactReveal === 'phone') {
      window.open(`tel:${agent.phone.replace(/\s/g, '')}`, '_self')
    } else {
      setContactReveal('phone')
    }
  }

  function handleEmail() {
    if (contactReveal === 'email') {
      window.open(`mailto:${agent.email}`, '_self')
    } else {
      setContactReveal('email')
    }
  }

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative flex flex-col rounded-2xl overflow-hidden bg-white"
      style={{
        border: '1px solid rgba(26,82,64,0.1)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}
      onMouseEnter={() => {
        setHovered(true)
      }}
      onMouseLeave={() => {
        setHovered(false)
        setContactReveal(null)
      }}
    >
      {/* Photo with overlay */}
      <div className="relative aspect-square overflow-hidden">
        <motion.div
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <Image
            src={agent.photo}
            alt={agent.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </motion.div>

        {/* Bio overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-end p-5"
          style={{ background: 'linear-gradient(to top, rgba(13,43,29,0.95) 0%, rgba(13,43,29,0.6) 55%, transparent 100%)' }}
        >
          <p className="text-sm leading-relaxed text-white/85">
            {agent.bio}
          </p>
        </motion.div>

        {/* Gold accent ribbon */}
        <div
          className="absolute top-4 right-0 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"
          style={{
            background: 'linear-gradient(135deg, #C9A35A, #A07E38)',
            borderRadius: '4px 0 0 4px',
          }}
        >
          Agent
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Name & title */}
        <div>
          <h3
            className="text-lg font-semibold tracking-wide"
            style={{ color: '#0F0F0F', fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            {agent.name}
          </h3>
          <p className="text-xs font-semibold uppercase tracking-widest mt-0.5" style={{ color: '#1A5240' }}>
            {agent.title}
          </p>
        </div>

        {/* Stats */}
        <div
          className="flex items-center gap-1 text-xs pt-3"
          style={{ color: '#6B7280', borderTop: '1px solid rgba(26,82,64,0.08)' }}
        >
          <span className="font-bold text-sm" style={{ color: '#1A5240' }}>{agent.salesCount}</span>
          <span className="ml-0.5">Sales</span>
          <span className="mx-2" style={{ color: 'rgba(26,82,64,0.2)' }}>|</span>
          <span className="font-bold text-sm" style={{ color: '#1A5240' }}>{agent.listings}</span>
          <span className="ml-0.5">Listings</span>
        </div>

        {/* Contact buttons */}
        <div className="flex items-center gap-3 mt-auto pt-1">
          <button
            onClick={handlePhone}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all duration-200 flex-1"
            style={{
              backgroundColor: contactReveal === 'phone' ? '#1A5240' : 'rgba(26,82,64,0.06)',
              color: contactReveal === 'phone' ? '#FFFFFF' : '#1A5240',
              border: `1px solid ${contactReveal === 'phone' ? '#1A5240' : 'rgba(26,82,64,0.15)'}`,
              fontWeight: 500,
            }}
            aria-label={contactReveal === 'phone' ? `Call ${agent.phone}` : `Show phone for ${agent.name}`}
            title={contactReveal === 'phone' ? `Click to call ${agent.phone}` : 'Click to reveal phone'}
          >
            <Phone size={13} />
            <span className="truncate">{contactReveal === 'phone' ? agent.phone : 'Phone'}</span>
          </button>

          <button
            onClick={handleEmail}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all duration-200 flex-1"
            style={{
              backgroundColor: contactReveal === 'email' ? '#C9A35A' : 'rgba(201,163,90,0.08)',
              color: contactReveal === 'email' ? '#FFFFFF' : '#A07E38',
              border: `1px solid ${contactReveal === 'email' ? '#C9A35A' : 'rgba(201,163,90,0.25)'}`,
              fontWeight: 500,
            }}
            aria-label={contactReveal === 'email' ? `Email ${agent.email}` : `Show email for ${agent.name}`}
            title={contactReveal === 'email' ? `Click to email ${agent.email}` : 'Click to reveal email'}
          >
            <Mail size={13} />
            <span className="truncate">{contactReveal === 'email' ? agent.email : 'Email'}</span>
          </button>
        </div>

        {/* View Profile */}
        <a
          href={`/agents/${agent.id}`}
          className="group flex items-center gap-1.5 text-xs font-semibold mt-1 transition-colors duration-200"
          style={{ color: '#1A5240' }}
        >
          View Profile
          <ChevronRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </a>
      </div>
    </motion.article>
  )
}

export default function AgentTeam({ agents }: AgentTeamProps) {
  return (
    <section className="py-28 px-4" style={{ backgroundColor: '#FFFFFF' }}>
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
            <p className="label-accent text-xs tracking-[0.3em]">Our Team</p>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A35A]" />
          </div>
          <h2
            className="text-4xl sm:text-5xl font-semibold leading-tight"
            style={{ color: '#0F0F0F', fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Meet Our{' '}
            <span
              className="italic"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.5px #1A5240',
              }}
            >
              Experts
            </span>
          </h2>
          <div className="gold-bar mx-auto mt-5" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </motion.div>

        {/* View all agents CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/agents">
            <ButtonColorful
              label="Meet All Agents"
              variant="forest"
              className="px-10 h-12 text-sm tracking-wide"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
