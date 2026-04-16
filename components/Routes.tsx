'use client'
import { useState, useEffect } from 'react'
import { getRoutesByCategory, type Route } from '@/lib/supabase'

interface RoutesProps {
  onChatOpen: (msg?: string) => void
}

const FILTERS = [
  { key: 'all', label: 'All Popular' },
  { key: 'heritage', label: '🏛️ Heritage' },
  { key: 'hills', label: '⛰️ Hills' },
  { key: 'pilgrimage', label: '🛕 Pilgrimage' },
  { key: 'wildlife', label: '🐯 Wildlife' },
]

export default function Routes({ onChatOpen }: RoutesProps) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [routes, setRoutes] = useState<Route[]>([])
  const [loading, setLoading] = useState(true)

  const fetchRoutes = async (cat: string) => {
    setLoading(true)
    try {
      const data = await getRoutesByCategory(cat)
      setRoutes(data)
    } catch (e) {
      // Fallback routes if DB not connected yet
      setRoutes([
        { id: '1', name: 'Delhi to Agra', from_city: 'Delhi', to_city: 'Agra', distance_km: 230, duration_hrs: '3.5 hrs', base_price: 2200, category: 'heritage', icon: '🏛️', is_featured: true },
        { id: '2', name: 'Delhi to Jaipur', from_city: 'Delhi', to_city: 'Jaipur', distance_km: 280, duration_hrs: '5 hrs', base_price: 2500, category: 'heritage', icon: '🏰', is_featured: true },
        { id: '3', name: 'Delhi to Haridwar', from_city: 'Delhi', to_city: 'Haridwar', distance_km: 220, duration_hrs: '4.5 hrs', base_price: 2100, category: 'pilgrimage', icon: '🛕', is_featured: true },
        { id: '4', name: 'Delhi to Rishikesh', from_city: 'Delhi', to_city: 'Rishikesh', distance_km: 240, duration_hrs: '5 hrs', base_price: 2300, category: 'pilgrimage', icon: '⛰️', is_featured: true },
        { id: '5', name: 'Delhi to Manali', from_city: 'Delhi', to_city: 'Manali', distance_km: 540, duration_hrs: '13 hrs', base_price: 4800, category: 'hills', icon: '🏔️', is_featured: true },
        { id: '6', name: 'Delhi to Shimla', from_city: 'Delhi', to_city: 'Shimla', distance_km: 370, duration_hrs: '7 hrs', base_price: 3500, category: 'hills', icon: '🌲', is_featured: true },
      ])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchRoutes(activeFilter) }, [activeFilter])

  const handleFilter = (cat: string) => {
    setActiveFilter(cat)
  }

  return (
    <section id="routes" className="py-14 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-sky-600 text-xs font-bold uppercase tracking-widest mb-2">Popular Routes</div>
        <h2 className="font-sora text-3xl font-black text-navy tracking-tight mb-2">Book your next journey</h2>
        <p className="text-slate-500 text-sm mb-6">Handpicked routes — best drivers, transparent pricing. Hundreds more available on request.</p>

        {/* Filter Tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => handleFilter(f.key)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                activeFilter === f.key
                  ? 'bg-sky-500 text-white border-sky-500'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-sky-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Routes Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-20 bg-slate-100 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {routes.map(r => (
              <div
                key={r.id}
                onClick={() => onChatOpen(`I want to book ${r.name} — ${r.distance_km}km, starts at ₹${r.base_price}`)}
                className="flex items-center gap-3 bg-white border border-slate-200 hover:border-sky-400 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-md group"
              >
                <div className="w-11 h-11 bg-sky-50 group-hover:bg-sky-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all">
                  {r.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-navy truncate">{r.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {r.distance_km} km &nbsp;·&nbsp; {r.duration_hrs} &nbsp;·&nbsp; 
                    <span className="text-slate-500 capitalize">{r.category}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-sm font-bold text-sky-600">₹{r.base_price.toLocaleString()}</div>
                  <div className="text-xs text-slate-400">onwards</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 text-center">
          <button
            onClick={() => onChatOpen('Show me more routes available from my city')}
            className="px-6 py-2.5 border border-sky-200 text-sky-600 rounded-xl text-sm font-semibold hover:bg-sky-50 transition-all"
          >
            See all routes — any city, any destination →
          </button>
        </div>
      </div>
    </section>
  )
}