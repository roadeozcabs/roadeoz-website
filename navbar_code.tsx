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
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? 'rgba(255,255,255,0.97)' : '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      boxShadow: scrolled ? '0 1px 8px rgba(0,0,0,0.06)' : 'none',
      transition: 'all 0.3s',
    }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', background: '#0ea5e9', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" fill="white" viewBox="0 0 24 24">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, gap: '2px' }}>
              <span style={{ fontFamily: 'Sora, sans-serif', fontSize: '22px', fontWeight: 800, color: '#0a1628' }}>
                Roadeoz<span style={{ color: '#0ea5e9' }}>.</span>
              </span>
              <span style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#0284c7' }}>
                Car Rentals
              </span>
            </div>
          </a>
          <div className="hidden md:flex" style={{ gap: '4px' }}>
            <a href="#services" style={{ padding: '8px 14px', fontSize: '13px', fontWeight: 500, color: '#64748b', textDecoration: 'none' }}>Services</a>
            <a href="#routes" style={{ padding: '8px 14px', fontSize: '13px', fontWeight: 500, color: '#64748b', textDecoration: 'none' }}>Routes</a>
            <a href="#safety" style={{ padding: '8px 14px', fontSize: '13px', fontWeight: 500, color: '#64748b', textDecoration: 'none' }}>Safety</a>
            <a href="#why" style={{ padding: '8px 14px', fontSize: '13px', fontWeight: 500, color: '#64748b', textDecoration: 'none' }}>Why Us</a>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button onClick={onChatOpen} className="hidden sm:flex" style={{ alignItems: 'center', gap: '6px', padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: '9px', fontSize: '13px', fontWeight: 600, color: '#0a1628', background: '#fff', cursor: 'pointer' }}>
              <span style={{ width: '7px', height: '7px', background: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
              Chat with us
            </button>
            <a href="#booking" style={{ padding: '9px 20px', background: '#0ea5e9', color: '#fff', borderRadius: '9px', fontSize: '13px', fontWeight: 700, textDecoration: 'none' }}>
              Book Now
            </a>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ padding: '8px', background: 'none', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer' }}>
              <div style={{ width: '18px', height: '2px', background: '#475569', marginBottom: '4px' }}></div>
              <div style={{ width: '18px', height: '2px', background: '#475569', marginBottom: '4px' }}></div>
              <div style={{ width: '18px', height: '2px', background: '#475569' }}></div>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div style={{ borderTop: '1px solid #f1f5f9', padding: '12px 0 16px' }}>
            <a href="#services" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '9px 4px', fontSize: '14px', color: '#475569', textDecoration: 'none' }}>Services</a>
            <a href="#routes" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '9px 4px', fontSize: '14px', color: '#475569', textDecoration: 'none' }}>Routes</a>
            <a href="#safety" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '9px 4px', fontSize: '14px', color: '#475569', textDecoration: 'none' }}>Safety</a>
            <a href="#why" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '9px 4px', fontSize: '14px', color: '#475569', textDecoration: 'none' }}>Why Us</a>
            <button onClick={() => { onChatOpen(); setMenuOpen(false) }} style={{ display: 'block', padding: '9px 4px', fontSize: '14px', fontWeight: 600, color: '#0284c7', background: 'none', border: 'none', cursor: 'pointer' }}>
              Chat with us
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}