export default function Footer() {
  return (
    <footer className="bg-navy pt-12 pb-6 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-0.5 mb-3">
              <span className="font-sora text-2xl font-black text-white tracking-tight">
                Roadeoz<span className="text-sky-400">.</span>
              </span>
              <span className="text-xs font-bold tracking-[2.5px] uppercase text-sky-500">Car Rentals</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4 max-w-xs">
              India's trusted car rental service. Every city, every route, every traveller — handled with care.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-sky-500/15 text-sky-400 rounded-full text-xs font-semibold">Delhi — Live</span>
              <span className="px-3 py-1 bg-slate-700 text-slate-400 rounded-full text-xs font-semibold">Bangalore — Coming Soon</span>
              <span className="px-3 py-1 bg-slate-700 text-slate-400 rounded-full text-xs font-semibold">Pan-India — Expanding</span>
            </div>
            <div className="mt-4">
              <a href="mailto:roadeoz@gmail.com" className="text-sky-400 text-sm hover:text-sky-300 transition-all">
                roadeoz@gmail.com
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="text-xs font-bold text-white uppercase tracking-widest mb-4">Services</div>
            <div className="space-y-2.5">
              {['Outstation', 'Local / Hourly', 'Airport Transfer', 'One Way Drop', 'Sharing Taxi', 'Event Booking', 'Luxury Cars'].map(s => (
                <a key={s} href="#services" className="block text-sm text-slate-500 hover:text-sky-400 transition-all">{s}</a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <div className="text-xs font-bold text-white uppercase tracking-widest mb-4">Company</div>
            <div className="space-y-2.5">
              {[
                { label: 'About Roadeoz', href: '#' },
                { label: 'Safety', href: '#safety' },
                { label: 'Become a Driver', href: '#' },
                { label: 'Partner with Us', href: '#' },
                { label: 'Terms & Conditions', href: '#' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Cancellation Policy', href: '#' },
              ].map(l => (
                <a key={l.label} href={l.href} className="block text-sm text-slate-500 hover:text-sky-400 transition-all">{l.label}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-slate-600 text-xs">© 2026 Roadeoz Car Rentals. All rights reserved.</p>
          <p className="text-slate-600 text-xs">Delhi, India</p>
        </div>
      </div>
    </footer>
  )
}