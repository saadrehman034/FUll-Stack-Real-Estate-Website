'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, CheckCircle, AlertCircle, ChevronDown, Send } from 'lucide-react'

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  propertyInterest: string
  budgetRange: string
  message: string
}

const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const },
  },
}

const successVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
  exit: { opacity: 0, scale: 0.9, y: -20, transition: { duration: 0.3 } },
}

const PROPERTY_OPTIONS = [
  { value: '', label: 'Select Interest' },
  { value: 'buy', label: 'Buy a Property' },
  { value: 'sell', label: 'Sell a Property' },
  { value: 'rent', label: 'Rent a Property' },
  { value: 'invest', label: 'Investment Opportunity' },
]

const BUDGET_OPTIONS = [
  { value: '', label: 'Select Budget Range' },
  { value: 'under-500k', label: 'Under $500,000' },
  { value: '500k-1m', label: '$500,000 – $1,000,000' },
  { value: '1m-2.5m', label: '$1,000,000 – $2,500,000' },
  { value: '2.5m-5m', label: '$2,500,000 – $5,000,000' },
  { value: '5m-10m', label: '$5,000,000 – $10,000,000' },
  { value: 'over-10m', label: 'Over $10,000,000' },
]

const contactDetails = [
  {
    icon: MapPin,
    label: 'Office',
    value: '888 Fifth Avenue, Penthouse Suite\nNew York, NY 10022',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (212) 555-0190',
    href: 'tel:+12125550190',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'inquiries@prestigeestates.com',
    href: 'mailto:inquiries@prestigeestates.com',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Fri: 9 AM – 7 PM\nSat – Sun: 10 AM – 5 PM',
  },
]

function InputField({
  label,
  error,
  index,
  children,
}: {
  label: string
  error?: string
  index: number
  children: React.ReactNode
}) {
  return (
    <motion.div
      custom={index}
      variants={fieldVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-col gap-1.5"
    >
      <label
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: '#4B5563' }}
      >
        {label}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs flex items-center gap-1"
          style={{ color: '#DC2626' }}
        >
          <AlertCircle size={11} />
          {error}
        </motion.p>
      )}
    </motion.div>
  )
}

const inputBase: React.CSSProperties = {
  backgroundColor: '#F9FAFB',
  border: '1.5px solid rgba(26,82,64,0.15)',
  color: '#0F0F0F',
  borderRadius: '10px',
  padding: '0.75rem 1rem',
  fontSize: '0.875rem',
  width: '100%',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  fontFamily: "'Inter', sans-serif",
}

const inputError: React.CSSProperties = {
  ...inputBase,
  borderColor: 'rgba(220,38,38,0.5)',
  backgroundColor: '#FEF2F2',
}

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({ mode: 'onBlur' })

  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [referenceId, setReferenceId] = useState<string | null>(null)

  async function onSubmit(data: ContactFormData) {
    setSubmitError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Something went wrong. Please try again.')
      }
      setReferenceId(json.reference)
      setSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  function handleReset() {
    reset()
    setSubmitted(false)
    setReferenceId(null)
    setSubmitError(null)
  }

  return (
    <section className="py-28 px-4" style={{ backgroundColor: '#FAF8F4' }}>
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A35A]" />
            <p className="label-accent text-xs tracking-[0.3em]">Get in Touch</p>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A35A]" />
          </div>
          <h2
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ fontFamily: '"Playfair Display", Georgia, serif', color: '#0F0F0F' }}
          >
            Begin Your{' '}
            <span className="italic" style={{ color: '#1A5240' }}>Journey</span>
          </h2>
          <p className="text-[#6B7280] max-w-md mx-auto">
            Our dedicated advisors are ready to guide you through every step of your real estate journey.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden"
          style={{
            boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
            border: '1px solid rgba(26,82,64,0.1)',
          }}
        >
          {/* Left panel — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative flex flex-col justify-between p-10 lg:p-14 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #0D2B1D 0%, #1A5240 60%, #0D2B1D 100%)',
            }}
          >
            {/* Decorative glow */}
            <div
              className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(201,163,90,0.1) 0%, transparent 70%)',
                transform: 'translate(-30%, -30%)',
              }}
            />
            <div
              className="absolute bottom-0 right-0 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(201,163,90,0.06) 0%, transparent 70%)',
                transform: 'translate(30%, 30%)',
              }}
            />

            <div className="relative z-10">
              <div className="gold-bar mb-8" />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] mb-5" style={{ color: '#C9A35A' }}>
                Prestige Estates
              </p>
              <h3
                className="text-3xl lg:text-4xl font-semibold leading-tight mb-6"
                style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                Where Every{' '}
                <span className="block italic" style={{ color: '#C9A35A' }}>
                  Detail Matters
                </span>
              </h3>
              <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Our dedicated advisors are ready to guide you through every step of your real estate journey — from first consultation to closing day.
              </p>
            </div>

            <div className="relative z-10 mt-10 flex flex-col gap-6">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'rgba(201,163,90,0.15)', border: '1px solid rgba(201,163,90,0.3)' }}
                  >
                    <Icon size={15} style={{ color: '#C9A35A' }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#C9A35A' }}>
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm whitespace-pre-line transition-colors duration-200 hover:text-white"
                        style={{ color: 'rgba(255,255,255,0.6)' }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm whitespace-pre-line" style={{ color: 'rgba(255,255,255,0.6)' }}>
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right panel — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
            className="relative p-10 lg:p-14"
            style={{ backgroundColor: '#FFFFFF' }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  variants={successVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex flex-col items-center justify-center text-center h-full min-h-[480px] gap-6"
                >
                  <div
                    className="flex items-center justify-center w-20 h-20 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #1A5240, #2A7A5E)',
                      boxShadow: '0 8px 24px rgba(26,82,64,0.3)',
                    }}
                  >
                    <CheckCircle size={36} style={{ color: '#FFFFFF' }} />
                  </div>
                  <div>
                    <h3
                      className="text-2xl font-semibold mb-3"
                      style={{ color: '#0F0F0F', fontFamily: '"Playfair Display", Georgia, serif' }}
                    >
                      Inquiry Received
                    </h3>
                    <p className="text-sm leading-relaxed max-w-xs mx-auto" style={{ color: '#6B7280' }}>
                      Thank you for reaching out. One of our expert advisors will contact you within 24 hours.
                    </p>
                    {referenceId && (
                      <p className="mt-3 text-xs font-mono" style={{ color: '#1A5240' }}>
                        Reference: {referenceId}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-lg transition-all duration-200"
                    style={{
                      border: '1.5px solid #1A5240',
                      color: '#1A5240',
                      backgroundColor: 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#1A5240';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#1A5240';
                    }}
                  >
                    Submit Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="mb-2">
                    <h3
                      className="text-xl font-semibold"
                      style={{ color: '#0F0F0F', fontFamily: '"Playfair Display", Georgia, serif' }}
                    >
                      Send an Inquiry
                    </h3>
                    <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
                      Fields marked with * are required
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="First Name *" error={errors.firstName?.message} index={0}>
                      <input
                        type="text"
                        placeholder="James"
                        style={errors.firstName ? inputError : inputBase}
                        {...register('firstName', { required: 'First name is required' })}
                        onFocus={(e) => { e.currentTarget.style.borderColor = '#1A5240'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26,82,64,0.08)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = errors.firstName ? 'rgba(220,38,38,0.5)' : 'rgba(26,82,64,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                      />
                    </InputField>
                    <InputField label="Last Name *" error={errors.lastName?.message} index={1}>
                      <input
                        type="text"
                        placeholder="Harrington"
                        style={errors.lastName ? inputError : inputBase}
                        {...register('lastName', { required: 'Last name is required' })}
                        onFocus={(e) => { e.currentTarget.style.borderColor = '#1A5240'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26,82,64,0.08)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = errors.lastName ? 'rgba(220,38,38,0.5)' : 'rgba(26,82,64,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                      />
                    </InputField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Email Address *" error={errors.email?.message} index={2}>
                      <input
                        type="email"
                        placeholder="james@example.com"
                        style={errors.email ? inputError : inputBase}
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                        })}
                        onFocus={(e) => { e.currentTarget.style.borderColor = '#1A5240'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26,82,64,0.08)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = errors.email ? 'rgba(220,38,38,0.5)' : 'rgba(26,82,64,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                      />
                    </InputField>
                    <InputField label="Phone Number" error={errors.phone?.message} index={3}>
                      <input
                        type="tel"
                        placeholder="+1 (212) 555-0100"
                        style={errors.phone ? inputError : inputBase}
                        {...register('phone', {
                          pattern: { value: /^[+\d\s\-().]{7,20}$/, message: 'Enter a valid phone number' },
                        })}
                        onFocus={(e) => { e.currentTarget.style.borderColor = '#1A5240'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26,82,64,0.08)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = errors.phone ? 'rgba(220,38,38,0.5)' : 'rgba(26,82,64,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                      />
                    </InputField>
                  </div>

                  <InputField label="Property Interest *" error={errors.propertyInterest?.message} index={4}>
                    <div className="relative">
                      <select
                        style={{ ...(errors.propertyInterest ? inputError : inputBase), appearance: 'none', WebkitAppearance: 'none', cursor: 'pointer', paddingRight: '2.5rem' }}
                        {...register('propertyInterest', { required: 'Please select an interest' })}
                      >
                        {PROPERTY_OPTIONS.map(({ value, label }) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </select>
                      <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A5240' }} />
                    </div>
                  </InputField>

                  <InputField label="Budget Range" error={errors.budgetRange?.message} index={5}>
                    <div className="relative">
                      <select
                        style={{ ...(errors.budgetRange ? inputError : inputBase), appearance: 'none', WebkitAppearance: 'none', cursor: 'pointer', paddingRight: '2.5rem' }}
                        {...register('budgetRange')}
                      >
                        {BUDGET_OPTIONS.map(({ value, label }) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </select>
                      <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A5240' }} />
                    </div>
                  </InputField>

                  <InputField label="Message" error={errors.message?.message} index={6}>
                    <textarea
                      placeholder="Tell us about your property goals, preferred locations, or any specific requirements..."
                      rows={4}
                      style={{ ...(errors.message ? inputError : inputBase), resize: 'vertical', minHeight: '110px' }}
                      {...register('message')}
                      onFocus={(e) => { e.currentTarget.style.borderColor = '#1A5240'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26,82,64,0.08)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(26,82,64,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </InputField>

                  <AnimatePresence>
                    {submitError && (
                      <motion.p
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2 text-sm p-3 rounded-lg"
                        style={{ color: '#DC2626', backgroundColor: '#FEF2F2', border: '1px solid rgba(220,38,38,0.2)' }}
                      >
                        <AlertCircle size={14} />
                        {submitError}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <motion.button
                    custom={7}
                    variants={fieldVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.015 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.985 }}
                    className="relative mt-2 py-4 px-8 rounded-xl text-sm font-semibold uppercase tracking-[0.15em] transition-all duration-300 overflow-hidden flex items-center justify-center gap-2"
                    style={{
                      background: isSubmitting
                        ? 'rgba(26,82,64,0.5)'
                        : 'linear-gradient(135deg, #1A5240 0%, #2A7A5E 100%)',
                      color: '#FFFFFF',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      boxShadow: isSubmitting ? 'none' : '0 8px 24px rgba(26,82,64,0.3)',
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                          className="inline-block w-4 h-4 rounded-full"
                          style={{ border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#FFFFFF' }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Inquiry
                      </>
                    )}
                  </motion.button>

                  <p className="text-xs text-center" style={{ color: '#9CA3AF' }}>
                    Your information is kept strictly confidential.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
