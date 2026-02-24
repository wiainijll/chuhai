'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import clsx from 'clsx'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCartStore()
  const drawerRef = useRef<HTMLDivElement>(null)
  const total = totalPrice()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      drawerRef.current?.focus()
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeCart()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, closeCart])

  return (
    <>
      {/* Backdrop */}
      <div
        className={clsx(
          'fixed inset-0 z-50 bg-ink-950/70 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        tabIndex={-1}
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
        className={clsx(
          'fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-ink-900 border-l border-gold-800/20 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] overscroll-contain focus:outline-none',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold-800/20">
          <h2 className="font-serif text-xl text-cream tracking-wide">Your Selection</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="text-cream/50 hover:text-gold-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded p-1"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <ShoppingBag size={48} className="text-gold-800/40" aria-hidden="true" />
              <p className="text-cream/40 font-serif text-lg">Your cart is empty</p>
              <p className="text-cream/25 text-sm">Discover our collection of rare agarwood</p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-4 text-gold-400 text-sm tracking-widest uppercase border border-gold-400/30 px-6 py-2.5 hover:bg-gold-400/10 transition-colors duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <article key={product.id} className="flex gap-4 py-4 border-b border-gold-800/15">
                <div className="w-16 h-16 rounded-sm overflow-hidden bg-ink-800 flex-shrink-0">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-cream/90 text-sm font-medium truncate">{product.name}</h3>
                  <p className="text-cream/40 text-xs mt-0.5">{product.origin}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 border border-gold-800/30 rounded">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-7 h-7 flex items-center justify-center text-cream/50 hover:text-gold-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded"
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="text-cream text-sm w-4 text-center font-variant-numeric tabular-nums" aria-label={`Quantity: ${quantity}`}>
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-7 h-7 flex items-center justify-center text-cream/50 hover:text-gold-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 rounded"
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-gold-400 text-sm font-semibold tabular-nums">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  aria-label={`Remove ${product.name} from cart`}
                  className="text-cream/20 hover:text-red-400 transition-colors duration-200 self-start mt-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-400 rounded"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </article>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-6 border-t border-gold-800/20 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-cream/50 text-sm tracking-widest uppercase">Subtotal</span>
              <span className="text-cream text-xl font-serif tabular-nums">${total.toFixed(2)}</span>
            </div>
            <p className="text-cream/30 text-xs">Shipping & taxes calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex items-center justify-center gap-2 w-full bg-gold-500 hover:bg-gold-400 text-ink-950 font-semibold text-sm tracking-[0.12em] uppercase py-4 transition-colors duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
            >
              Proceed to Checkout
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={closeCart}
              className="w-full text-center text-cream/40 text-xs tracking-widest uppercase hover:text-cream/60 transition-colors duration-200 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
