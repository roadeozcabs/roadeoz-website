'use client'

interface ServicesProps {
  onChatOpen: (msg?: string) => void
}

const SERVICES = [
  { icon: '🛣️', name: 'Outstation', desc: 'City to city — return trip, round trip, multi-day', tag: 'Most Popular' },
  { icon: '🕐', name: 'Local / Hourly', desc: '4hr, 8hr, 12hr packages within your city', tag: '' },
  { icon: '✈️', name: 'Airport Transfer', desc: 'Fixed price + flight tracking — always on time', tag: '' },
  { icon: '➡️', name: 'One Way Drop', desc: 'Point A to B — no return billing to you', tag: '' },
  { icon: '👥', name: 'Sharing Taxi', desc: 'Same route, split cost — save 40% on fare', tag: 'Save Money' },
  { icon: '🗺️', name: 'Multi-City Trip', desc: 'Infinite stops — Chardham, Golden Triangle & more', tag: 'Long Trips' },
  { icon: '💒', name: 'Event Booking', desc: 'Weddings, shoots, conferences — fleet arranged', tag: '' },
  { icon: '⭐', name: 'Luxury Cars', desc: 'Mercedes, BMW, Audi — chauffeur-driven premium', tag: '' },
]

export default function Services({ onChatOpen }: ServicesProps) {
  return (
    <section id="services" className="py-14 px-4 sm:px-6 bg-sky-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">What We Offer</div>
        <h2 className="font-sora text-3xl font-black text-navy tracking-tight mb-2">Every type of ride, covered</h2>
        <p className="text-slate-500 text-sm mb-8">From quick airport pickups to 25-day yatras — Roadeoz handles every journey</p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              onClick={() => onChatOpen(`I want to book a ${s.name} trip`)}
              className="relative bg-white border border-slate-200 hover:border-sky-400 rounded-2xl p-4 sm:p-5 cursor-pointer transition-all hover:shadow-md hover:-translate-y-1 group text-center"
            >
              {s.tag && (
                <div className="absolute -top-2 right-3 bg-sky-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  {s.tag}
                </div>
              )}
              <div className="w-12 h-12 bg-sky-50 group-hover:bg-sky-100 rounded-xl flex items-center justify-center mx-auto mb-3 text-2xl transition-all">
                {s.icon}
              </div>
              <div className="text-sm font-bold text-navy mb-1">{s.name}</div>
              <div className="text-xs text-slate-500 leading-snug">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}