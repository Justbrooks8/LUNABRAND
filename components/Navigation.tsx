'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [cartCount] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fafaf8]/95 backdrop-blur-sm border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-light tracking-[0.3em] text-stone-900 hover:text-stone-600 transition-colors">
            LUNA
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {[
              { label: 'New Arrivals', href: '/products' },
              { label: 'Men', href: '/products' },
              { label: 'Collections', href: '/collections' },
              { label: 'Best Sellers', href: '/products' },
              { label: 'About', href: '/about' },
              { label: 'Journal', href: '/about' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.15em] uppercase text-stone-600 hover:text-stone-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="hidden lg:flex items-center justify-center w-8 h-8 text-stone-600 hover:text-stone-900 transition-colors">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button className="hidden lg:flex items-center justify-center w-8 h-8 text-stone-600 hover:text-stone-900 transition-colors">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
            <button className="flex items-center justify-center w-8 h-8 text-stone-600 hover:text-stone-900 transition-colors relative">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-stone-900 text-white text-[9px] flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            {/* Mobile menu button */}
            <button
              className="lg:hidden flex items-center justify-center w-8 h-8 text-stone-600"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#fafaf8] border-t border-stone-200/60 px-6 py-6">
          <div className="flex flex-col gap-5">
            {[
              { label: 'New Arrivals', href: '/products' },
              { label: 'Men', href: '/products' },
              { label: 'Collections', href: '/collections' },
              { label: 'Best Sellers', href: '/products' },
              { label: 'About', href: '/about' },
              { label: 'Journal', href: '/about' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[11px] font-medium tracking-[0.15em] uppercase text-stone-700 hover:text-stone-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
