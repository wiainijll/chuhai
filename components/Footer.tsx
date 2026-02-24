'use client'

import Link from 'next/link'
import { Instagram, Facebook, Youtube, Twitter } from 'lucide-react'

const LINKS = {
  shop: [
    { href: '/products?category=sticks', label: 'Incense Sticks' },
    { href: '/products?category=coils', label: 'Coil Incense' },
    { href: '/products?category=chips', label: 'Wood Chips' },
    { href: '/products?category=accessories', label: 'Gift Sets' },
  ],
  company: [
    { href: '/about', label: 'Our Story' },
    { href: '/about#sourcing', label: 'Sustainable Sourcing' },
    { href: '/about#authenticity', label: 'Authenticity Guarantee' },
    { href: '/about#certificates', label: 'CITES Certificates' },
  ],
  support: [
    { href: '/faq', label: 'FAQ' },
    { href: '/shipping', label: 'Shipping & Returns' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/wholesale', label: 'Wholesale Inquiries' },
  ],
}

const SOCIAL = [
  { href: 'https://instagram.com', label: 'Follow on Instagram', Icon: Instagram },
  { href: 'https://facebook.com', label: 'Follow on Facebook', Icon: Facebook },
  { href: 'https://youtube.com', label: 'Subscribe on YouTube', Icon: Youtube },
  { href: 'https://x.com', label: 'Follow on X (Twitter)', Icon: Twitter },
]

const CERTIFICATIONS = ['CITES II', 'FSC Certified', 'ISO 9001', 'Cruelty-Free']

export default function Footer() {
  return (
    <footer className="bg-ink-950 border-t border-gold-800/20" role="contentinfo">
      {/* Newsletter */}
      <div className="border-b border-gold-800/15">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-serif text-2xl text-cream tracking-wide">
                Join the Inner Circle
              </h2>
              <p className="text-cream/40 text-sm mt-1.5 text-pretty">
                Exclusive access to rare finds, cultivation stories & member-only offers.
              </p>
            </div>
            <form
              className="flex gap-0 w-full lg:w-auto"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter subscription"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                placeholder="Your email address…"
                autoComplete="email"
                spellCheck={false}
                className="flex-1 lg:w-64 bg-ink-800 border border-gold-800/30 border-r-0 text-cream/80 placeholder-cream/20 text-sm px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:border-gold-400 rounded-l transition-colors duration-200"
              />
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-400 text-ink-950 text-xs font-bold tracking-[0.15em] uppercase px-6 py-3 transition-colors duration-300 rounded-r focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 whitespace-nowrap touch-manipulation"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
              aria-label="Chen Xiang Chuhai — Home"
            >
              <p className="text-gold-400 font-serif text-2xl tracking-[0.15em] uppercase">Chen Xiang</p>
              <p className="text-cream/30 text-[10px] tracking-[0.4em] uppercase mt-0.5">沉香出海</p>
            </Link>
            <p className="text-cream/40 text-sm mt-5 leading-relaxed max-w-xs text-pretty">
              Purveyors of the world's finest agarwood since 2010. Every piece authenticated, ethically sourced, and delivered worldwide.
            </p>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2 mt-6" aria-label="Certifications">
              {CERTIFICATIONS.map((cert) => (
                <span
                  key={cert}
                  className="border border-gold-800/30 text-cream/30 text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-sm"
                >
                  {cert}
                </span>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-4 mt-6" aria-label="Social media links">
              {SOCIAL.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-cream/30 hover:text-gold-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h3 className="text-cream/60 text-[10px] tracking-[0.25em] uppercase mb-5">Shop</h3>
            <ul className="space-y-3" role="list">
              {LINKS.shop.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-cream/40 hover:text-gold-400 text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-cream/60 text-[10px] tracking-[0.25em] uppercase mb-5">Company</h3>
            <ul className="space-y-3" role="list">
              {LINKS.company.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-cream/40 hover:text-gold-400 text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-cream/60 text-[10px] tracking-[0.25em] uppercase mb-5">Support</h3>
            <ul className="space-y-3" role="list">
              {LINKS.support.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-cream/40 hover:text-gold-400 text-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold-800/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/20 text-xs">
            © {new Date().getFullYear()} Chen Xiang Chuhai. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((label) => (
              <Link
                key={label}
                href="#"
                className="text-cream/20 hover:text-cream/40 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2" aria-label="Accepted payment methods">
            {['VISA', 'MC', 'AMEX', 'PayPal', 'Alipay'].map((method) => (
              <span
                key={method}
                className="bg-ink-800 border border-gold-800/20 text-cream/30 text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-sm"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
