'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, Percent, Calendar, TrendingDown } from 'lucide-react'

interface MortgageCalculatorProps {
  initialPrice?: number
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatShort(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  return `$${value}`
}

function calculateMonthly(principal: number, annualRate: number, years: number) {
  if (annualRate === 0) return principal / (years * 12)
  const r = annualRate / 100 / 12
  const n = years * 12
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
}

export default function MortgageCalculator({ initialPrice = 5_000_000 }: MortgageCalculatorProps) {
  const [homePrice, setHomePrice] = useState(initialPrice)
  const [downPaymentPct, setDownPaymentPct] = useState(20)
  const [interestRate, setInterestRate] = useState(6.5)
  const [loanTerm, setLoanTerm] = useState(30)

  const downPayment = (homePrice * downPaymentPct) / 100
  const principal = homePrice - downPayment
  const monthlyPayment = calculateMonthly(principal, interestRate, loanTerm)
  const totalPayment = monthlyPayment * loanTerm * 12
  const totalInterest = totalPayment - principal

  const sliderConfig = [
    {
      icon: DollarSign,
      label: 'Home Price',
      value: homePrice,
      min: 1_000_000,
      max: 50_000_000,
      step: 250_000,
      display: formatShort(homePrice),
      onChange: (v: number) => setHomePrice(v),
    },
    {
      icon: Percent,
      label: 'Down Payment',
      value: downPaymentPct,
      min: 5,
      max: 50,
      step: 1,
      display: `${downPaymentPct}% (${formatShort(downPayment)})`,
      onChange: (v: number) => setDownPaymentPct(v),
    },
    {
      icon: TrendingDown,
      label: 'Interest Rate',
      value: interestRate,
      min: 2,
      max: 12,
      step: 0.1,
      display: `${interestRate.toFixed(1)}%`,
      onChange: (v: number) => setInterestRate(v),
    },
    {
      icon: Calendar,
      label: 'Loan Term',
      value: loanTerm,
      min: 10,
      max: 30,
      step: 5,
      display: `${loanTerm} Years`,
      onChange: (v: number) => setLoanTerm(v),
    },
  ]

  return (
    <div className="bg-[#1E293B] border border-[#6366F1]/15 rounded-2xl p-8">
      {/* Monthly Payment Display */}
      <div className="text-center mb-10 pb-8 border-b border-[#6366F1]/10">
        <p className="label-accent mb-2">Estimated Monthly Payment</p>
        <motion.p
          key={monthlyPayment.toFixed(0)}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl md:text-5xl font-bold text-[#6366F1]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {formatCurrency(monthlyPayment)}
        </motion.p>
        <p className="text-[#94A3B8] text-sm mt-2">per month</p>
      </div>

      {/* Sliders */}
      <div className="space-y-7 mb-10">
        {sliderConfig.map(({ icon: Icon, label, value, min, max, step, display, onChange }) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon size={14} className="text-[#6366F1]" />
                <span className="text-[#94A3B8] text-sm">{label}</span>
              </div>
              <span className="text-white font-semibold text-sm">{display}</span>
            </div>
            <div className="relative">
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-1.5 appearance-none rounded-full cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #6366F1 0%, #6366F1 ${
                    ((value - min) / (max - min)) * 100
                  }%, #2a2a2a ${((value - min) / (max - min)) * 100}%, #2a2a2a 100%)`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Breakdown */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Loan Amount', value: formatShort(principal) },
          { label: 'Total Interest', value: formatShort(totalInterest) },
          { label: 'Total Cost', value: formatShort(totalPayment) },
        ].map(({ label, value }) => (
          <div key={label} className="text-center bg-[#0F172A] rounded-xl p-4">
            <p className="text-white font-bold text-lg">{value}</p>
            <p className="text-[#94A3B8] text-xs mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button className="w-full mt-6 border border-[#6366F1]/30 hover:border-[#6366F1] text-[#6366F1] hover:bg-[#6366F1]/10 font-semibold py-3 rounded-xl transition-all duration-200 text-sm">
        Speak to a Mortgage Advisor
      </button>
    </div>
  )
}
