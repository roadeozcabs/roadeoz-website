'use client'
import { useState, useEffect, useRef } from 'react'
import { saveChatMessage } from '@/lib/supabase'

interface Message {
  role: 'user' | 'bot'
  text: string
  time: string
}

interface ChatWidgetProps {
  isOpen: boolean
  onToggle: () => void
  initialMessage?: string
}

const getTime = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

const BOT_RESPONSES: Record<string, string> = {
  default: 'Thank you for reaching out! To help you quickly, please share:\n📍 Your pickup city & destination\n📅 Travel date & time\n👥 Number of passengers\n\nI\'ll arrange a verified driver for you right away!',
  greeting: 'Namaste! 🙏 Welcome to Roadeoz.\n\nI\'m here to help you book your ride. Tell me where you want to go and I\'ll take care of everything!',
  price: 'Our pricing is fully transparent — no hidden charges:\n\n🚗 Sedan: starts ₹12-15/km\n🚙 SUV/Innova: starts ₹18-22/km\n✈️ Airport transfer: fixed zone pricing\n👥 Sharing rides: 40% cheaper than full cab\n\nFinal price depends on route. Which route are you interested in?',
  agra: '🏛️ Delhi → Agra\n\nDistance: 230 km | ~3.5 hrs\n🚗 Sedan: from ₹2,200\n🚙 SUV: from ₹2,800\n\nCovers: Yamuna Expressway\nSee: Taj Mahal, Agra Fort, Fatehpur Sikri\n\nShare your date to confirm booking!',
  manali: '🏔️ Delhi → Manali\n\nDistance: 540 km | ~12-14 hrs\n🚗 Sedan: from ₹4,800\n🚙 SUV: from ₹5,800\n🚐 Innova: from ₹6,200\n\nBest route: NH44 → Chandigarh → Kullu → Manali\n\nWant to book? Share your travel date!',
  jaipur: '🏰 Delhi → Jaipur\n\nDistance: 280 km | ~5 hrs\n🚗 Sedan: from ₹2,500\n🚙 SUV: from ₹3,200\n\nRoute: NH48 via Gurugram\nSee: Amber Fort, Hawa Mahal, City Palace\n\nReady to book? Share your date!',
  haridwar: '🛕 Delhi → Haridwar\n\nDistance: 220 km | ~4.5 hrs\n🚗 Sedan: from ₹2,100\n\nAlso covers: Rishikesh (30km more)\nBest time: Early morning for Ganga Aarti\n\nShare your travel date to book!',
  airport: '✈️ Airport Transfer\n\nWe cover all major airports:\n• Delhi IGI (T1, T2, T3)\n• Mumbai CSIA (T1, T2)\n• Bangalore Kempegowda\n\n✅ Fixed price — no meter\n✅ Flight delay? Driver adjusts automatically\n✅ Free wait: 30min domestic, 60min international\n\nShare your airport, date & drop address!',
  safety: '🛡️ Your safety is our top priority:\n\n✓ Live GPS — share location with family\n✓ Route deviation alert — 500m off = instant notify\n✓ Driver verified with Aadhaar biometrics\n✓ SOS button in app\n✓ Female driver option available\n✓ Trip monitoring throughout\n\nEvery driver is police-verified. Zero unverified drivers.',
  female: '💗 SafeRide — for women travellers:\n\n✓ Female driver when available\n✓ Our team checks on you during journey\n✓ Emergency alert — immediate response\n✓ Night trip — enhanced monitoring\n✓ Cancel anytime — zero charge\n✓ Safe arrival confirmation\n\nYou\'re never alone on a Roadeoz trip.',
  sharing: '👥 Sharing Taxi\n\nTravel with others going the same route!\n\n✓ Save 40% vs full cab\n✓ Verified co-passengers\n✓ Female-only option available\n✓ Max 3 pickups on route\n✓ Fixed fare per seat\n\nWhich route? I\'ll check availability!',
  corporate: 'For corporate accounts and bulk bookings:\n\n📧 Email: roadeoz@gmail.com\n\nOur team will set up your corporate account with:\n✓ Monthly GST billing\n✓ Employee travel management\n✓ Real-time trip tracking\n✓ Fixed rates, no surge\n\nWe\'ll respond within 2-4 hours!',
  cancel: 'Our cancellation policy:\n\n✅ 24+ hrs before: FREE cancellation\n⚡ 2-24 hrs: 25% charge\n⚠️ 30min-2hrs: 50% charge\n❌ Under 30 min: 100% charge\n\nNo advance payment needed for most bookings — pay the driver on pickup!',
  booking: 'To book your ride, I need:\n\n📍 From city & destination\n📅 Travel date & preferred time\n👤 Your name & phone number\n🚗 Car preference (Sedan/SUV)\n\nOr use the booking form on our website for instant confirmation!',
  hills: '⛰️ Hill station routes from Delhi:\n\n• Manali — 540km — from ₹4,800\n• Shimla — 370km — from ₹3,500\n• Mussoorie — 290km — from ₹2,800\n• Nainital — 310km — from ₹2,900\n• Dharamshala — 480km — from ₹4,500\n\nWhich destination? Share dates to book!',
}

function getResponse(text: string): string {
  const l = text.toLowerCase()
  if (l.match(/^(hi|hello|hey|namaste|hii|helo)/)) return BOT_RESPONSES.greeting
  if (l.includes('agra') || l.includes('taj')) return BOT_RESPONSES.agra
  if (l.includes('manali')) return BOT_RESPONSES.manali
  if (l.includes('jaipur')) return BOT_RESPONSES.jaipur
  if (l.includes('haridwar') || l.includes('rishikesh')) return BOT_RESPONSES.haridwar
  if (l.includes('airport')) return BOT_RESPONSES.airport
  if (l.includes('hill') || l.includes('shimla') || l.includes('mussoorie') || l.includes('nainital')) return BOT_RESPONSES.hills
  if (l.includes('shar') || l.includes('pool') || l.includes('cabpool')) return BOT_RESPONSES.sharing
  if (l.includes('female') || l.includes('women') || l.includes('lady') || l.includes('saferide')) return BOT_RESPONSES.female
  if (l.includes('safe') || l.includes('security') || l.includes('gps') || l.includes('track')) return BOT_RESPONSES.safety
  if (l.includes('price') || l.includes('rate') || l.includes('cost') || l.includes('kitna')) return BOT_RESPONSES.price
  if (l.includes('cancel') || l.includes('refund')) return BOT_RESPONSES.cancel
  if (l.includes('corporate') || l.includes('company') || l.includes('bulk') || l.includes('b2b')) return BOT_RESPONSES.corporate
  if (l.includes('book') || l.includes('cab') || l.includes('car') || l.includes('ride') || l.includes('taxi')) return BOT_RESPONSES.booking
  return BOT_RESPONSES.default
}

const SESSION_ID = `session_${Date.now()}`

export default function ChatWidget({ isOpen, onToggle, initialMessage }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: 'Namaste! 🙏 Welcome to Roadeoz.\n\nI\'m here to help with bookings, pricing, routes, and anything else. How can I help you today?',
      time: getTime()
    }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [showQR, setShowQR] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    if (isOpen && initialMessage) {
      setTimeout(() => {
        handleSend(initialMessage)
      }, 600)
    }
  }, [isOpen, initialMessage])

  const handleSend = async (text?: string) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setShowQR(false)

    const userMsg: Message = { role: 'user', text: msg, time: getTime() }
    setMessages(prev => [...prev, userMsg])
    setTyping(true)

    await saveChatMessage(SESSION_ID, 'user', msg)

    setTimeout(async () => {
      const response = getResponse(msg)
      const botMsg: Message = { role: 'bot', text: response, time: getTime() }
      setMessages(prev => [...prev, botMsg])
      setTyping(false)
      await saveChatMessage(SESSION_ID, 'assistant', response)
    }, 900 + Math.random() * 600)
  }

  const QUICK_REPLIES = [
    'Book a cab', 'Delhi to Agra price', 'Airport pickup', 'Female safety', 'Sharing taxi', 'Cancellation policy'
  ]

  return (
    <>
      {/* Chat Window */}
      <div className={`fixed bottom-24 right-4 sm:right-6 w-[340px] sm:w-[360px] bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden transition-all duration-300 ${
        isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
        style={{ maxHeight: '520px' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-600 to-sky-500 px-4 py-3.5 flex items-center gap-3">
          <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-white text-sm font-bold">Roadeoz Support</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sky-100 text-xs">Online — replies instantly</span>
            </div>
          </div>
          <button onClick={onToggle} className="w-7 h-7 bg-white/15 hover:bg-white/25 rounded-full flex items-center justify-center text-white transition-all text-lg leading-none">
            ×
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" style={{ minHeight: '200px' }}>
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} max-w-[88%] ${m.role === 'user' ? 'self-end' : 'self-start'}`}>
              <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                m.role === 'user'
                  ? 'bg-sky-500 text-white rounded-br-sm'
                  : 'bg-sky-50 text-navy rounded-bl-sm'
              }`}>
                {m.text}
              </div>
              <div className="text-xs text-slate-400 mt-1 px-1">{m.time}</div>
            </div>
          ))}
          {typing && (
            <div className="self-start">
              <div className="bg-sky-50 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {showQR && (
          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {QUICK_REPLIES.map(qr => (
              <button
                key={qr}
                onClick={() => handleSend(qr)}
                className="px-3 py-1.5 bg-sky-50 border border-sky-100 hover:bg-sky-100 hover:border-sky-300 rounded-full text-xs font-semibold text-sky-700 transition-all"
              >
                {qr}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-3 py-3 border-t border-slate-100 flex gap-2">
          <input
            className="flex-1 border border-slate-200 focus:border-sky-400 rounded-xl px-3 py-2 text-sm outline-none transition-all"
            placeholder="Type your message..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={() => handleSend()}
            className="w-9 h-9 bg-sky-500 hover:bg-sky-600 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
          >
            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
              <path d="M2 21l21-9L2 3v7l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* FAB Button */}
      <button
        onClick={onToggle}
        className="fixed bottom-5 right-4 sm:right-6 w-14 h-14 bg-sky-500 hover:bg-sky-600 rounded-full flex items-center justify-center shadow-lg shadow-sky-500/40 hover:shadow-sky-500/60 transition-all hover:scale-105 z-50"
      >
        <svg className={`w-6 h-6 fill-white transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} viewBox="0 0 24 24">
          <path d={isOpen
            ? 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'
            : 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z'
          }/>
        </svg>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 border-2 border-white rounded-full text-white text-xs font-bold flex items-center justify-center">1</span>
        )}
      </button>
    </>
  )
}