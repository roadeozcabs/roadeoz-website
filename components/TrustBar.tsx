export default function TrustBar() {
  const items = [
    { icon: '✓', text: 'Aadhaar Verified Drivers' },
    { icon: '✓', text: 'Live GPS Tracking' },
    { icon: '✓', text: 'Route Deviation Alerts' },
    { icon: '✓', text: 'Female SafeRide Program' },
    { icon: '✓', text: 'GST Invoices' },
    { icon: '✓', text: 'Free Cancellation 24hr+' },
  ]

  return (
    <div className="bg-navy py-3 px-4">
      <div className="max-w-6xl mx-auto flex flex-wrap gap-4 justify-center">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-4 h-4 bg-sky-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {item.icon}
            </span>
            <span className="text-slate-300 text-xs font-semibold">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}