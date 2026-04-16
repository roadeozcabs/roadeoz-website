export default function Safety() {
  const generalFeatures = [
    { title: 'Live GPS Tracking', desc: 'Real-time location shareable to 3 emergency contacts anytime during the trip' },
    { title: 'Route Deviation Alert', desc: '500m off planned route — instant alert to you, your contacts & our ops team. First in India.' },
    { title: 'Driver Identity Check', desc: 'Photo taken at trip start — confirms the right verified driver is operating your ride' },
    { title: 'SOS Button', desc: 'One tap — alerts nearest police, your emergency contacts, and our 24/7 operations team' },
    { title: 'Biometric Verified Drivers', desc: 'Every driver is Aadhaar-verified with police clearance — zero unverified profiles' },
  ]

  const femaleFeatures = [
    { b: 'Female driver option', rest: ' — auto-assigned for solo female bookings when available' },
    { b: 'Regular check-ins during trip', rest: ' — our team stays in touch throughout your journey' },
    { b: 'Emergency alert system', rest: ' — one message triggers immediate response' },
    { b: 'Night trip monitoring', rest: ' — enhanced checks and real-time oversight' },
    { b: 'Safe arrival confirmation', rest: ' — we follow up until you confirm you have reached' },
    { b: 'Cancel anytime', rest: ' — zero charge if you feel uncomfortable at any point' },
  ]

  return (
    <section id="safety" className="py-14 px-4 sm:px-6 bg-navy">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-500/20 text-sky-300 px-3 py-1.5 rounded-full text-xs font-bold mb-4">
              🛡️ Safety First — Always
            </div>
            <h2 className="font-sora text-3xl font-black text-white tracking-tight mb-6 leading-tight">
              Your safety is our<br />highest priority
            </h2>
            <div className="space-y-4">
              {generalFeatures.map((f, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-6 h-6 bg-sky-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 16 16">
                      <path d="M13.5 2.5l-7 7-3-3L2 8l4.5 4.5 8.5-8.5z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-white text-sm font-semibold">{f.title}</span>
                    <span className="text-slate-400 text-sm"> — {f.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Female Safety Card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 border-t-4 border-t-pink-500">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">💗</span>
              <h3 className="font-sora text-lg font-bold text-white">SafeRide — For Women</h3>
            </div>
            <div className="space-y-3">
              {femaleFeatures.map((f, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-2 h-2 bg-pink-400 rounded-full flex-shrink-0 mt-2"></div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    <strong className="text-white">{f.b}</strong>{f.rest}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 p-3 bg-pink-500/10 border border-pink-500/20 rounded-xl">
              <p className="text-pink-200 text-xs font-medium text-center">
                A dedicated team monitors every solo female trip, day and night
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}