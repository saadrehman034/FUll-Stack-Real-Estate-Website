'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  ArrowLeft,
  Home,
  Video,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react'

interface BookingFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  propertyInterest: string
  preferredDate: string
  preferredTime: string
  viewingType: 'in-person' | 'virtual'
  message: string
}

const PROPERTY_OPTIONS = [
  { value: '', label: 'Select Property Interest' },
  { value: 'beverly-hills-villa', label: 'Beverly Hills Villa' },
  { value: 'manhattan-penthouse', label: 'Manhattan Penthouse' },
  { value: 'malibu-ocean-estate', label: 'Malibu Ocean Estate' },
  { value: 'aspen-mountain-retreat', label: 'Aspen Mountain Retreat' },
  { value: 'miami-beach-modern', label: 'Miami Beach Modern' },
  { value: 'palm-beach-mansion', label: 'Palm Beach Mansion' },
  { value: 'other', label: 'Other / Not Sure Yet' },
]

const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM',
]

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

function onFocus(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
  e.currentTarget.style.borderColor = '#1A5240'
  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26,82,64,0.08)'
}

function onBlurClean(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, hasError: boolean) {
  e.currentTarget.style.borderColor = hasError ? 'rgba(220,38,38,0.5)' : 'rgba(26,82,64,0.15)'
  e.currentTarget.style.boxShadow = 'none'
}

export default function BookViewingPage() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormData>({
    mode: 'onBlur',
    defaultValues: { viewingType: 'in-person' },
  })

  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [referenceId, setReferenceId] = useState<string | null>(null)

  const viewingType = watch('viewingType')

  async function onSubmit(data: BookingFormData) {
    setSubmitError(null)
    try {
      const res = await fetch('/api/book-viewing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.error || 'Something went wrong.')
      setReferenceId(json.reference)
      setSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#FAF8F4' }}>
      {/* Hero banner */}
      <div
        className="relative flex items-end pt-32 pb-16 px-4"
        style={{ background: 'linear-gradient(135deg, #0D2B1D 0%, #1A5240 60%, #0D2B1D 100%)' }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,163,90,0.1) 0%, transparent 70%)' }}
        />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm mb-6 transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.6)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#C9A35A'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-10" style={{ background: '#C9A35A' }} />
            <p className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: '#C9A35A' }}>
              Private Viewings
            </p>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Book a{' '}
            <span style={{ color: '#C9A35A', fontStyle: 'italic' }}>Viewing</span>
          </h1>
          <p className="text-base max-w-xl" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Schedule a private showing with one of our expert advisors — in person or via a premium virtual tour.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-3xl p-12 text-center flex flex-col items-center gap-6"
                  style={{ border: '1px solid rgba(26,82,64,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #1A5240, #2A7A5E)', boxShadow: '0 8px 24px rgba(26,82,64,0.3)' }}
                  >
                    <CheckCircle size={36} color="#FFFFFF" />
                  </div>
                  <div>
                    <h2
                      className="text-3xl font-bold mb-3"
                      style={{ fontFamily: '"Playfair Display", Georgia, serif', color: '#0F0F0F' }}
                    >
                      Viewing Booked!
                    </h2>
                    <p className="text-[#6B7280] max-w-sm mx-auto leading-relaxed">
                      Your viewing has been confirmed. A Prestige Estates advisor will reach out within 2 hours to finalize the details.
                    </p>
                    {referenceId && (
                      <div
                        className="mt-4 inline-block px-4 py-2 rounded-lg"
                        style={{ backgroundColor: 'rgba(26,82,64,0.08)', border: '1px solid rgba(26,82,64,0.15)' }}
                      >
                        <p className="text-sm font-mono font-semibold" style={{ color: '#1A5240' }}>
                          Reference: {referenceId}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-4 mt-2">
                    <button
                      onClick={() => { reset(); setSubmitted(false); setReferenceId(null); }}
                      className="px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                      style={{ border: '1.5px solid #1A5240', color: '#1A5240' }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1A5240'; e.currentTarget.style.color = '#FFFFFF'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#1A5240'; }}
                    >
                      Book Another
                    </button>
                    <Link
                      href="/properties"
                      className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                      style={{ background: 'linear-gradient(135deg, #1A5240, #2A7A5E)', boxShadow: '0 4px 12px rgba(26,82,64,0.3)' }}
                    >
                      Browse Properties
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl p-8 lg:p-10"
                  style={{ border: '1px solid rgba(26,82,64,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}
                >
                  <h2
                    className="text-2xl font-bold mb-1"
                    style={{ fontFamily: '"Playfair Display", Georgia, serif', color: '#0F0F0F' }}
                  >
                    Viewing Details
                  </h2>
                  <p className="text-sm mb-8" style={{ color: '#9CA3AF' }}>
                    Fields marked with * are required
                  </p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                    {/* Viewing type toggle */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#4B5563' }}>
                        Viewing Type *
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { value: 'in-person', label: 'In-Person', Icon: Home },
                          { value: 'virtual', label: 'Virtual Tour', Icon: Video },
                        ].map(({ value, label, Icon }) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setValue('viewingType', value as 'in-person' | 'virtual')}
                            className="flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left"
                            style={{
                              borderColor: viewingType === value ? '#1A5240' : 'rgba(26,82,64,0.12)',
                              backgroundColor: viewingType === value ? 'rgba(26,82,64,0.05)' : '#FFFFFF',
                            }}
                          >
                            <div
                              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{
                                background: viewingType === value
                                  ? 'linear-gradient(135deg, #1A5240, #2A7A5E)'
                                  : 'rgba(26,82,64,0.08)',
                              }}
                            >
                              <Icon size={16} color={viewingType === value ? '#FFFFFF' : '#1A5240'} />
                            </div>
                            <span
                              className="text-sm font-semibold"
                              style={{ color: viewingType === value ? '#1A5240' : '#6B7280' }}
                            >
                              {label}
                            </span>
                          </button>
                        ))}
                      </div>
                      <input type="hidden" {...register('viewingType')} />
                    </div>

                    {/* Name row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4B5563' }}>
                          First Name *
                        </label>
                        <input
                          type="text"
                          placeholder="James"
                          style={errors.firstName ? inputError : inputBase}
                          {...register('firstName', { required: 'Required' })}
                          onFocus={onFocus}
                          onBlur={(e) => onBlurClean(e, !!errors.firstName)}
                        />
                        {errors.firstName && (
                          <p className="text-xs flex items-center gap-1" style={{ color: '#DC2626' }}>
                            <AlertCircle size={11} /> {errors.firstName.message}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4B5563' }}>
                          Last Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Harrington"
                          style={errors.lastName ? inputError : inputBase}
                          {...register('lastName', { required: 'Required' })}
                          onFocus={onFocus}
                          onBlur={(e) => onBlurClean(e, !!errors.lastName)}
                        />
                        {errors.lastName && (
                          <p className="text-xs flex items-center gap-1" style={{ color: '#DC2626' }}>
                            <AlertCircle size={11} /> {errors.lastName.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4B5563' }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          placeholder="james@example.com"
                          style={errors.email ? inputError : inputBase}
                          {...register('email', {
                            required: 'Email is required',
                            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                          })}
                          onFocus={onFocus}
                          onBlur={(e) => onBlurClean(e, !!errors.email)}
                        />
                        {errors.email && (
                          <p className="text-xs flex items-center gap-1" style={{ color: '#DC2626' }}>
                            <AlertCircle size={11} /> {errors.email.message}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4B5563' }}>
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="+1 (212) 555-0100"
                          style={errors.phone ? inputError : inputBase}
                          {...register('phone', {
                            required: 'Phone is required',
                            pattern: { value: /^[+\d\s\-().]{7,20}$/, message: 'Invalid phone' },
                          })}
                          onFocus={onFocus}
                          onBlur={(e) => onBlurClean(e, !!errors.phone)}
                        />
                        {errors.phone && (
                          <p className="text-xs flex items-center gap-1" style={{ color: '#DC2626' }}>
                            <AlertCircle size={11} /> {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Property interest */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4B5563' }}>
                        Property Interest *
                      </label>
                      <div className="relative">
                        <select
                          style={{ ...(errors.propertyInterest ? inputError : inputBase), appearance: 'none', WebkitAppearance: 'none', paddingRight: '2.5rem', cursor: 'pointer' }}
                          {...register('propertyInterest', { required: 'Please select a property' })}
                        >
                          {PROPERTY_OPTIONS.map(({ value, label }) => (
                            <option key={value} value={value}>{label}</option>
                          ))}
                        </select>
                        <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A5240' }} />
                      </div>
                      {errors.propertyInterest && (
                        <p className="text-xs flex items-center gap-1" style={{ color: '#DC2626' }}>
                          <AlertCircle size={11} /> {errors.propertyInterest.message}
                        </p>
                      )}
                    </div>

                    {/* Date + Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5" style={{ color: '#4B5563' }}>
                          <Calendar size={12} /> Preferred Date *
                        </label>
                        <input
                          type="date"
                          min={today}
                          style={errors.preferredDate ? inputError : inputBase}
                          {...register('preferredDate', { required: 'Please select a date' })}
                          onFocus={onFocus}
                          onBlur={(e) => onBlurClean(e, !!errors.preferredDate)}
                        />
                        {errors.preferredDate && (
                          <p className="text-xs flex items-center gap-1" style={{ color: '#DC2626' }}>
                            <AlertCircle size={11} /> {errors.preferredDate.message}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5" style={{ color: '#4B5563' }}>
                          <Clock size={12} /> Preferred Time *
                        </label>
                        <div className="relative">
                          <select
                            style={{ ...(errors.preferredTime ? inputError : inputBase), appearance: 'none', WebkitAppearance: 'none', paddingRight: '2.5rem', cursor: 'pointer' }}
                            {...register('preferredTime', { required: 'Please select a time' })}
                          >
                            <option value="">Select Time</option>
                            {TIME_SLOTS.map((t) => (
                              <option key={t} value={t}>{t}</option>
                            ))}
                          </select>
                          <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#1A5240' }} />
                        </div>
                        {errors.preferredTime && (
                          <p className="text-xs flex items-center gap-1" style={{ color: '#DC2626' }}>
                            <AlertCircle size={11} /> {errors.preferredTime.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#4B5563' }}>
                        Additional Notes
                      </label>
                      <textarea
                        placeholder="Any specific requirements, accessibility needs, or questions for your advisor..."
                        rows={4}
                        style={{ ...inputBase, resize: 'vertical', minHeight: '100px' }}
                        {...register('message')}
                        onFocus={onFocus}
                        onBlur={(e) => onBlurClean(e, false)}
                      />
                    </div>

                    {/* Error */}
                    <AnimatePresence>
                      {submitError && (
                        <motion.p
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-sm p-3 rounded-lg"
                          style={{ color: '#DC2626', backgroundColor: '#FEF2F2', border: '1px solid rgba(220,38,38,0.2)' }}
                        >
                          <AlertCircle size={14} />
                          {submitError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl text-sm font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 flex items-center justify-center gap-2"
                      style={{
                        background: isSubmitting ? 'rgba(26,82,64,0.5)' : 'linear-gradient(135deg, #1A5240 0%, #2A7A5E 100%)',
                        boxShadow: isSubmitting ? 'none' : '0 8px 24px rgba(26,82,64,0.3)',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) {
                          e.currentTarget.style.boxShadow = '0 12px 32px rgba(26,82,64,0.4)';
                          e.currentTarget.style.transform = 'translateY(-1px)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(26,82,64,0.3)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Booking...
                        </>
                      ) : (
                        <>
                          <Calendar size={16} />
                          Confirm Booking
                        </>
                      )}
                    </button>

                    <p className="text-xs text-center" style={{ color: '#9CA3AF' }}>
                      No commitment required. Cancel or reschedule anytime.
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            {/* Why book with us */}
            <div
              className="bg-white rounded-2xl p-6"
              style={{ border: '1px solid rgba(26,82,64,0.1)', boxShadow: '0 4px 16px rgba(0,0,0,0.05)' }}
            >
              <h3
                className="text-lg font-bold mb-4"
                style={{ fontFamily: '"Playfair Display", Georgia, serif', color: '#0F0F0F' }}
              >
                Why Book With Us
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'Expert Guidance', desc: 'Your dedicated advisor knows every detail of each property.' },
                  { title: 'Flexible Scheduling', desc: 'Available 7 days a week, including evenings by appointment.' },
                  { title: 'Virtual or In-Person', desc: 'Premium virtual tours with 4K live streaming available.' },
                  { title: 'Strictly Private', desc: 'All viewings are by appointment only — no open houses.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'linear-gradient(135deg, #C9A35A, #A07E38)' }}>
                      <CheckCircle size={11} color="#FFFFFF" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#0F0F0F' }}>{title}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div
              className="rounded-2xl p-6"
              style={{ background: 'linear-gradient(135deg, #0D2B1D 0%, #1A5240 100%)' }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] mb-4" style={{ color: '#C9A35A' }}>
                Need Help?
              </p>
              <p className="text-sm mb-5" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Prefer to speak with an advisor directly? We&apos;re here to help.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:+12125550190"
                  className="flex items-center gap-3 text-sm transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.75)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#C9A35A'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
                >
                  <Phone size={15} style={{ color: '#C9A35A' }} />
                  +1 (212) 555-0190
                </a>
                <a
                  href="mailto:viewings@prestigeestates.com"
                  className="flex items-center gap-3 text-sm transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.75)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#C9A35A'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
                >
                  <Mail size={15} style={{ color: '#C9A35A' }} />
                  viewings@prestigeestates.com
                </a>
                <div className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  <MapPin size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#C9A35A' }} />
                  <span>888 Fifth Avenue, Penthouse Suite<br />New York, NY 10022</span>
                </div>
              </div>
            </div>

            {/* Browse properties */}
            <Link
              href="/properties"
              className="flex items-center justify-between p-5 rounded-2xl text-sm font-semibold transition-all duration-200 group"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(201,163,90,0.3)',
                color: '#0F0F0F',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#C9A35A';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(201,163,90,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(201,163,90,0.3)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
              }}
            >
              <span>Browse All Properties</span>
              <span className="text-[#C9A35A] group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
