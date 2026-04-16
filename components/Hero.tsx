'use client'
import BookingForm from './BookingForm'

interface HeroProps {
  onBookingSuccess: (id: string, name: string) => void
  onChatOpen: (msg?: string) => void
}

export default function Hero({ onBookingSuccess, onChatOpen }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-sky-50 via-white to-white overflow-hidden pt-10 pb-12 px-4 sm:px-6">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-radial-gradient rounded-full opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)' }}
      />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-3 py-1.5 rounded-full text-xs font-bold mb-5 tracking-wide">
              <span className="w-2 h-2 bg-sky-500 rounded-full"></span>
              India's Most Trusted Car Rental
            </div>
            
            <h1 className="font-sora text-4xl sm:text-5xl font-black text-navy leading-tight tracking-tight mb-4">
              Your ride,<br />
              <span className="text-sky-500">anywhere</span><br />
              in India.
            </h1>
            
            <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-lg">
              Verified drivers. Transparent pricing. Every city, every route. 
              From quick airport transfers to 25-day Chardham yatras — 
              we handle every journey with care.
            </p>

            {/* Stats */}
            <div className="flex gap-6 mb-6">
              <div>
                <div className="font-sora text-2xl font-black text-navy">500+</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Cities & Routes</div>
              </div>
              <div className="w-px bg-slate-200"></div>
              <div>
                <div className="font-sora text-2xl font-black text-navy">100%</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Verified Drivers</div>
              </div>
              <div className="w-px bg-slate-200"></div>
              <div>
                <div className="font-sora text-2xl font-black text-navy">₹0</div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">Hidden Charges</div>
              </div>
            </div>

            {/* Mobile chat CTA */}
            <div className="flex items-center gap-3 lg:hidden">
              <button
                onClick={() => onChatOpen()}
                className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-navy hover:border-sky-400 hover:text-sky-600 transition-all bg-white"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Chat with us
              </button>
              <span className="text-xs text-slate-400">Always online, instant replies</span>
            </div>
          </div>

          {/* Right — Booking Form */}
          <div className="animate-fade-up">
            <BookingForm onSuccess={onBookingSuccess} onChatOpen={onChatOpen} />
          </div>
        </div>
      </div>
    </section>
  )
}