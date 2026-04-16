const STATS = [
  { num: '500+', label: 'Cities & Routes', desc: 'Pan-India coverage — every destination, every town across India' },
  { num: '24/7', label: 'Always Available', desc: 'Our team is always online — instant booking confirmation, round the clock' },
  { num: '100%', label: 'Verified Drivers', desc: 'Aadhaar biometric verification + police clearance for every single driver' },
  { num: '₹0', label: 'Hidden Charges', desc: 'Driver and client both verify extra charges — complete billing transparency' },
]

const DIFFERENTIATORS = [
  'Route deviation alert — instant notification if driver goes off-track (India first)',
  'Driver selfie with you at trip start — confirms correct driver every time',
  'Both-sided billing verification — no surprise charges at trip end',
  'Incomplete booking recovery — we follow up if you didn\'t complete your booking',
  'Female driver pool — dedicated for solo female travellers',
  'Multi-city trips — infinite stops, 25-day yatras fully supported',
]

export default function WhyUs() {
  return (
    <section id="why" className="py-14 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">Why Roadeoz</div>
        <h2 className="font-sora text-3xl font-black text-navy tracking-tight mb-2">Built different, from the ground up</h2>
        <p className="text-slate-500 text-sm mb-10">Not just another cab aggregator — a complete travel ecosystem built around your safety and trust</p>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {STATS.map((s, i) => (
            <div key={i} className="bg-sky-50 border border-sky-100 rounded-2xl p-5">
              <div className="font-sora text-3xl font-black text-sky-500 mb-1">{s.num}</div>
              <div className="text-sm font-bold text-navy mb-2">{s.label}</div>
              <div className="text-xs text-slate-500 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Differentiators */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
          <h3 className="font-sora text-lg font-bold text-navy mb-4">What makes us different</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DIFFERENTIATORS.map((d, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="w-5 h-5 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 fill-white" viewBox="0 0 16 16">
                    <path d="M13.5 2.5l-7 7-3-3L2 8l4.5 4.5 8.5-8.5z"/>
                  </svg>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}