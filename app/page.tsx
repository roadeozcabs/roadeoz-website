'use client'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Services from '@/components/Services'
import Routes from '@/components/Routes'
import Safety from '@/components/Safety'
import WhyUs from '@/components/WhyUs'
import ChatWidget from '@/components/ChatWidget'
import Footer from '@/components/Footer'

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInitialMsg, setChatInitialMsg] = useState<string | undefined>()
  const [bookingSuccess, setBookingSuccess] = useState<{ id: string; name: string } | null>(null)

  const openChat = (msg?: string) => {
    setChatInitialMsg(msg)
    setChatOpen(true)
  }

  const handleBookingSuccess = (id: string, name: string) => {
    setBookingSuccess({ id, name })
  }

  return (
    <main className="min-h-screen">
      {/* Booking success banner */}
      {bookingSuccess && (
        <div className="fixed top-0 left-0 right-0 z-[100] bg-green-500 text-white py-3 px-4 text-center text-sm font-semibold">
          ✓ Booking received! Confirmation will be sent shortly on your phone.
          <span className="ml-2 font-normal opacity-80">Ref: {bookingSuccess.id}</span>
          <button onClick={() => setBookingSuccess(null)} className="ml-4 text-white/70 hover:text-white">×</button>
        </div>
      )}

      <Navbar onChatOpen={openChat} />
      <Hero onBookingSuccess={handleBookingSuccess} onChatOpen={openChat} />
      <TrustBar />
      <Services onChatOpen={openChat} />
      <Routes onChatOpen={openChat} />
      <Safety />
      <WhyUs />

      {/* CTA Banner */}
      <section className="py-12 px-4 bg-gradient-to-r from-sky-700 to-sky-500 text-center">
        <h3 className="font-sora text-2xl sm:text-3xl font-black text-white mb-3 tracking-tight">
          Ready to book your ride?
        </h3>
        <p className="text-sky-100 text-sm mb-6 max-w-md mx-auto">
          Instant confirmation. Verified driver. No advance payment.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#booking" className="px-8 py-3 bg-white text-sky-600 rounded-xl font-bold text-sm hover:bg-sky-50 transition-all">
            Book a Ride →
          </a>
          <button onClick={() => openChat()} className="px-8 py-3 bg-white/15 hover:bg-white/25 border border-white/30 text-white rounded-xl font-bold text-sm transition-all">
            Chat with us
          </button>
        </div>
      </section>

      <Footer />

      <ChatWidget
        isOpen={chatOpen}
        onToggle={() => setChatOpen(!chatOpen)}
        initialMessage={chatInitialMsg}
      />
    </main>
  )
}