'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Send, Sparkles } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  id: string
}

const GREETING = "Hello! I'm your Prestige Estates AI assistant. How can I help you find your perfect luxury property today?"

const QUICK_REPLIES = ['Browse Villas', 'Price Range Guide', 'Schedule Viewing']

const AUTO_RESPONSES = [
  "Our villa collection spans Beverly Hills, Malibu, and the French Riviera. Each property features private pools, panoramic views, and world-class amenities. Prices begin at $8M. Would you like me to highlight a few exceptional options?",
  "Our portfolio ranges from $4M starter luxury apartments in Manhattan to $45M trophy estates in Bel Air. The majority of our listings fall between $8M and $25M. What budget range are you considering?",
  "I'd be happy to arrange a private viewing. Our advisors are available 7 days a week and can meet you in person or via video call. Could you let me know your preferred dates and which property caught your interest?",
  "Prestige Estates represents properties in Beverly Hills, Bel Air, Malibu, Manhattan, Miami Beach, Aspen, Greenwich, and Palm Beach. Each market has distinct characteristics — which location appeals most to you?",
  "Our off-market portfolio includes several exceptional properties not publicly listed. These represent some of our most remarkable offerings. To access this collection, a brief qualification conversation with one of our principals is required. Shall I arrange that?",
  "Investment-wise, our clients have seen consistent appreciation across all markets we serve. Properties in Beverly Hills and Manhattan have historically delivered 6–9% annual appreciation over the past decade. I can connect you with our investment analysis team for a detailed briefing.",
]

let responseIndex = 0

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: GREETING, id: 'greeting' },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [messages, isOpen])

  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMsg: Message = { role: 'user', content: text.trim(), id: Date.now().toString() }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setIsTyping(true)

    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 600))

    const response = AUTO_RESPONSES[responseIndex % AUTO_RESPONSES.length]
    responseIndex++

    setIsTyping(false)
    setMessages((m) => [
      ...m,
      { role: 'assistant', content: response, id: Date.now().toString() },
    ])
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="w-80 sm:w-96 bg-[#1E293B] border border-[#6366F1]/20 rounded-2xl overflow-hidden shadow-2xl"
            style={{ boxShadow: '0 0 40px rgba(99,102,241,0.12), 0 20px 60px rgba(0,0,0,0.6)' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1E293B] to-[#1a1a0e] border-b border-[#6366F1]/20 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center">
                  <Bot size={16} className="text-[#6366F1]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Prestige AI</p>
                  <p className="text-[#6366F1] text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#94A3B8] hover:text-white transition-colors p-1"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-full bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center mr-2 shrink-0 mt-0.5">
                      <Bot size={12} className="text-[#6366F1]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#6366F1] text-white font-medium rounded-br-sm'
                        : 'bg-[#1e1e1e] text-[#e0e0e0] rounded-bl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#6366F1]/15 border border-[#6366F1]/30 flex items-center justify-center shrink-0">
                      <Bot size={12} className="text-[#6366F1]" />
                    </div>
                    <div className="bg-[#1e1e1e] rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 bg-[#6366F1] rounded-full"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr}
                  onClick={() => sendMessage(qr)}
                  className="shrink-0 text-xs border border-[#6366F1]/25 hover:border-[#6366F1]/60 text-[#6366F1] hover:bg-[#6366F1]/10 px-3 py-1.5 rounded-full transition-colors"
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-2">
              <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#6366F1]/15 focus-within:border-[#6366F1]/40 rounded-xl px-4 py-2.5 transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about properties..."
                  className="flex-1 bg-transparent text-white placeholder-[#555] text-sm outline-none"
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim()}
                  className="text-[#6366F1] disabled:opacity-30 hover:text-[#818CF8] transition-colors shrink-0"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full bg-[#6366F1] text-white flex items-center justify-center shadow-lg"
        style={{ boxShadow: '0 0 0 0 rgba(99,102,241,0.4)' }}
        animate={{
          boxShadow: isOpen
            ? '0 4px 20px rgba(99,102,241,0.5)'
            : ['0 0 0 0 rgba(99,102,241,0.4)', '0 0 0 10px rgba(99,102,241,0)', '0 0 0 0 rgba(99,102,241,0)'],
        }}
        transition={{ duration: 2, repeat: isOpen ? 0 : Infinity }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Sparkles size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
