'use client'
import { useState, useEffect } from 'react'

interface NavbarProps {
  onChatOpen: () => void
}

export default function Navbar({ onChatOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/97 backdrop-blur-md shadow-sm border-b border-slate-200' 
        : 'bg-white border-b border-slate-100'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <a href="/" className="flex flex-col leading-none gap-0.5 no-underline">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-sky-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                </svg>
              </div>
              <div>
                <span className="font-sora text-2xl font-black text-navy tracking-tight leading-none">
                  Roadeoz<span className="text-sky-500">.</span>
                </span>
                <div className="text-[9px] font-bold tracking-[2.5px] uppercase text-sky-600 leading-none mt-0.5">
                  Car Rentals
                </div>
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <a href="#services" className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-all">Services</a>
            <a href="#routes" className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-all">Routes</a>
            <a href="#safety" className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-all">Safety</a>
            <a href="#why" className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-all">Why Us</a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onChatOpen}
              className="hidden sm:flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-navy hover:border-sky-400 hover:text-sky-600 transition-all bg-white"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Chat with us
            </button>
            
              href="#booking"
              className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm font-bold transition-all"
            >
              Book Now
            </a>
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg border border-slate-200"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <div className="w-5 h-0.5 bg-slate-600 mb-1"></div>
              <div className="w-5 h-0.5 bg-slate-600 mb-1"></div>
              <div className="w-5 h-0.5 bg-slate-600"></div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-slate-100">
            <div className="flex flex-col gap-1">
              <a href="#services" onClick={() => setMenuOpen(false)} className="px-3 py-2 text-sm font-medium text-slate-600 hover:bg-sky-50 rounded-lg">Services</a>
              <a href="#routes" onClick={() => setMenuOpen(false)} className="px-3 py-2 text-sm font-medium text-slate-600 hover:bg-sky-50 rounded-lg">Routes</a>
              <a href="#safety" onClick={() => setMenuOpen(false)} className="px-3 py-2 text-sm font-medium text-slate-600 hover:bg-sky-50 rounded-lg">Safety</a>
              <a href="#why" onClick={() => setMenuOpen(false)} className="px-3 py-2 text-sm font-medium text-slate-600 hover:bg-sky-50 rounded-lg">Why Us</a>
              <button onClick={() => { onChatOpen(); setMenuOpen(false) }} className="text-left px-3 py-2 text-sm font-semibold text-sky-600">Chat with us →</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}