'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, Menu, X, Search, Globe } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import clsx from 'clsx'

const NAV_LINKS = [
  { href: '/products', label: 'Collection' },
  { href: '/about', label: 'Our Story' },
  { href: '/products?category=chips', label: 'Wood Chips' },
  { href: '/products?category=accessories', label: 'Gift Sets' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openCart, totalItems } = useCartStore()
  const count = totalItems()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-ink-950/95 backdrop-blur-md border-b border-gold-800/30 py-3'
            : 'bg-transparent py-5'
        )}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-6 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
            aria-label="Chen Xiang Chuhai — Home"
          >
            <span className="text-gold-400 font-serif text-xl tracking-[0.15em] uppercase group-hover:text-gold-300 transition-colors duration-300">
              Chen Xiang
            </span>
            <span className="text-cream/50 font-sans text-[10px] tracking-[0.4em] uppercase">
              沉香出海 · Since 2010
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-cream/70 hover:text-gold-400 text-sm tracking-[0.12em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              type="button"
              aria-label="Search products"
              className="text-cream/60 hover:text-gold-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded p-1"
            >
              <Search size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Select language"
              className="text-cream/60 hover:text-gold-400 transition-colors duration-300 flex items-center gap-1.5 text-xs tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded p-1"
            >
              <Globe size={14} aria-hidden="true" />
              EN
            </button>
            <button
              type="button"
              aria-label={`Shopping cart, ${count} item${count !== 1 ? 's' : ''}`}
              onClick={openCart}
              className="relative text-cream/60 hover:text-gold-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded p-1"
            >
              <ShoppingBag size={20} aria-hidden="true" />
              {count > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 bg-gold-500 text-ink-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </button>
          </div>

          {/* Mobile actions */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              type="button"
              aria-label={`Shopping cart, ${count} item${count !== 1 ? 's' : ''}`}
              onClick={openCart}
              className="relative text-cream/70 hover:text-gold-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
            >
              <ShoppingBag size={20} aria-hidden="true" />
              {count > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 bg-gold-500 text-ink-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-cream/70 hover:text-gold-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
        className={clsx(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div
          className="absolute inset-0 bg-ink-950/90 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <nav
          className={clsx(
            'absolute top-0 right-0 h-full w-72 bg-ink-900 border-l border-gold-800/30 px-8 py-20 flex flex-col gap-6 transition-transform duration-300',
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          )}
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-cream/80 hover:text-gold-400 text-lg tracking-[0.12em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
            >
              {label}
            </Link>
          ))}
          <div className="mt-8 pt-8 border-t border-gold-800/30">
            <button
              type="button"
              className="flex items-center gap-2 text-cream/50 text-sm tracking-widest"
            >
              <Globe size={14} aria-hidden="true" />
              EN / 中文
            </button>
          </div>
        </nav>
      </div>
    </>
  )
}
