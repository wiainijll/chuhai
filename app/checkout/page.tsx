'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { CreditCard, Lock, CheckCircle, ChevronDown, ArrowLeft } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import clsx from 'clsx'

type Step = 'info' | 'shipping' | 'payment' | 'success'
type PayMethod = 'card' | 'paypal' | 'alipay' | 'wechat'

const SHIPPING_OPTIONS = [
  { id: 'express', label: 'DHL Express', sub: '3–5 Business Days', price: 28 },
  { id: 'premium', label: 'FedEx Priority', sub: '2–3 Business Days', price: 48 },
  { id: 'free', label: 'Standard Airmail', sub: '7–14 Business Days', price: 0, minOrder: 150 },
]

function formatCard(value: string): string {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2)
  return digits
}

function detectCardType(num: string): string {
  const n = num.replace(/\s/g, '')
  if (/^4/.test(n)) return 'VISA'
  if (/^5[1-5]/.test(n)) return 'MC'
  if (/^3[47]/.test(n)) return 'AMEX'
  return ''
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore()
  const [step, setStep] = useState<Step>('info')
  const [shipping, setShipping] = useState('express')
  const [payMethod, setPayMethod] = useState<PayMethod>('card')
  const [cardNum, setCardNum] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const subtotal = totalPrice()
  const shippingCost = SHIPPING_OPTIONS.find((s) => s.id === shipping)?.price ?? 28
  const tax = subtotal * 0.08
  const total = subtotal + shippingCost + tax
  const cardType = detectCardType(cardNum)

  const validate = (fields: Record<string, string>) => {
    const errs: Record<string, string> = {}
    if (!fields.email?.includes('@')) errs.email = 'Enter a valid email address'
    if (!fields.firstName) errs.firstName = 'First name is required'
    if (!fields.lastName) errs.lastName = 'Last name is required'
    if (!fields.address) errs.address = 'Address is required'
    if (!fields.city) errs.city = 'City is required'
    if (!fields.zip) errs.zip = 'Postal code is required'
    if (!fields.country) errs.country = 'Country is required'
    return errs
  }

  const validatePayment = () => {
    const errs: Record<string, string> = {}
    if (payMethod === 'card') {
      if (cardNum.replace(/\s/g, '').length < 16) errs.cardNum = 'Enter a valid 16-digit card number'
      if (expiry.length < 5) errs.expiry = 'Enter valid expiry (MM/YY)'
      if (cvv.length < 3) errs.cvv = 'Enter valid CVV'
    }
    return errs
  }

  const handleInfoSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const errs = validate(data as Record<string, string>)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      const firstKey = Object.keys(errs)[0]
      document.getElementById(firstKey)?.focus()
      return
    }
    setErrors({})
    setStep('shipping')
  }

  const handlePaySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validatePayment()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      const firstKey = Object.keys(errs)[0]
      document.getElementById(firstKey)?.focus()
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setStep('success')
      clearCart()
    }, 2200)
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-green-900/40 border border-green-600/40 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={36} className="text-green-400" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-4xl text-cream">Order Confirmed</h1>
          <p className="text-cream/50 mt-4 leading-relaxed text-pretty">
            Thank you for your order. A confirmation email has been sent with your receipt and tracking details.
          </p>
          <p className="text-gold-400 font-mono text-sm mt-4 tabular-nums">
            Order #{Math.random().toString(36).slice(2, 10).toUpperCase()}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              href="/products"
              className="bg-gold-500 hover:bg-gold-400 text-ink-950 font-bold text-sm tracking-widest uppercase px-8 py-3.5 transition-colors duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="border border-gold-600/30 text-gold-400 text-sm tracking-widest uppercase px-8 py-3.5 hover:bg-gold-400/10 transition-colors duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-cream/40 hover:text-gold-400 text-sm mb-8 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
        >
          <ArrowLeft size={15} aria-hidden="true" /> Continue Shopping
        </Link>

        <h1 className="font-serif text-3xl text-cream mb-2">Secure Checkout</h1>
        <div className="flex items-center gap-2 text-cream/30 text-xs mb-8">
          <Lock size={12} aria-hidden="true" />
          <span>256-bit SSL encrypted · Your information is protected</span>
        </div>

        {/* Progress indicator */}
        <nav aria-label="Checkout steps">
          <ol className="flex items-center gap-0 mb-10" role="list">
            {(['info', 'shipping', 'payment'] as Step[]).map((s, i) => (
              <li key={s} className="flex items-center">
                <div className={clsx(
                  'flex items-center gap-2 text-xs tracking-widest uppercase',
                  step === s ? 'text-gold-400' : i < (['info', 'shipping', 'payment'] as Step[]).indexOf(step) ? 'text-gold-600/60' : 'text-cream/20'
                )}>
                  <span className={clsx(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border',
                    step === s ? 'bg-gold-500 border-gold-500 text-ink-950' :
                    i < (['info', 'shipping', 'payment'] as Step[]).indexOf(step) ? 'bg-gold-800/40 border-gold-700/40 text-gold-600' :
                    'border-gold-800/20 text-cream/20'
                  )}>
                    {i + 1}
                  </span>
                  <span className="hidden sm:inline">{s === 'info' ? 'Details' : s === 'shipping' ? 'Shipping' : 'Payment'}</span>
                </div>
                {i < 2 && <div className="w-8 sm:w-16 h-px bg-gold-800/20 mx-2" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Main form */}
          <div className="lg:col-span-3">

            {/* Step 1: Customer Info */}
            {step === 'info' && (
              <form onSubmit={handleInfoSubmit} noValidate aria-label="Customer information" className="space-y-5">
                <h2 className="font-serif text-xl text-cream mb-6">Customer Details</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                      First Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      required
                      spellCheck={false}
                      aria-required="true"
                      aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                      aria-invalid={!!errors.firstName}
                      placeholder="John…"
                      className={clsx(
                        'w-full bg-ink-800 border text-cream/80 placeholder-cream/20 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                        errors.firstName ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                      )}
                    />
                    {errors.firstName && <p id="firstName-error" className="text-red-400 text-xs mt-1" role="alert">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                      Last Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      required
                      spellCheck={false}
                      aria-required="true"
                      aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                      aria-invalid={!!errors.lastName}
                      placeholder="Doe…"
                      className={clsx(
                        'w-full bg-ink-800 border text-cream/80 placeholder-cream/20 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                        errors.lastName ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                      )}
                    />
                    {errors.lastName && <p id="lastName-error" className="text-red-400 text-xs mt-1" role="alert">{errors.lastName}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    spellCheck={false}
                    aria-required="true"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={!!errors.email}
                    placeholder="your@email.com…"
                    className={clsx(
                      'w-full bg-ink-800 border text-cream/80 placeholder-cream/20 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                      errors.email ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                    )}
                  />
                  {errors.email && <p id="email-error" className="text-red-400 text-xs mt-1" role="alert">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    spellCheck={false}
                    placeholder="+1 234 567 8900…"
                    className="w-full bg-ink-800 border border-gold-800/30 text-cream/80 placeholder-cream/20 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:border-gold-400 transition-colors"
                  />
                </div>

                <h3 className="font-serif text-lg text-cream mt-8 mb-4">Shipping Address</h3>

                <div>
                  <label htmlFor="address" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                    Street Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.address}
                    placeholder="123 Main Street…"
                    className={clsx(
                      'w-full bg-ink-800 border text-cream/80 placeholder-cream/20 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                      errors.address ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                    )}
                  />
                  {errors.address && <p className="text-red-400 text-xs mt-1" role="alert">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                      City <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.city}
                      placeholder="New York…"
                      className={clsx(
                        'w-full bg-ink-800 border text-cream/80 placeholder-cream/20 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                        errors.city ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                      )}
                    />
                    {errors.city && <p className="text-red-400 text-xs mt-1" role="alert">{errors.city}</p>}
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                      Postal Code <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="zip"
                      name="zip"
                      type="text"
                      autoComplete="postal-code"
                      inputMode="numeric"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.zip}
                      placeholder="10001…"
                      className={clsx(
                        'w-full bg-ink-800 border text-cream/80 placeholder-cream/20 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                        errors.zip ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                      )}
                    />
                    {errors.zip && <p className="text-red-400 text-xs mt-1" role="alert">{errors.zip}</p>}
                  </div>
                </div>

                <div className="relative">
                  <label htmlFor="country" className="block text-cream/50 text-xs tracking-widest uppercase mb-1.5">
                    Country <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.country}
                    defaultValue=""
                    className={clsx(
                      'w-full appearance-none bg-ink-800 border text-cream/80 text-sm px-4 py-3 pr-9 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors cursor-pointer',
                      errors.country ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                    )}
                  >
                    <option value="" disabled>Select country…</option>
                    {['United States', 'United Kingdom', 'Australia', 'Canada', 'Germany', 'France', 'Japan', 'Singapore', 'UAE', 'Saudi Arabia', 'China', 'Hong Kong', 'Other'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 bottom-3.5 text-cream/30 pointer-events-none" aria-hidden="true" />
                  {errors.country && <p className="text-red-400 text-xs mt-1" role="alert">{errors.country}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-400 text-ink-950 font-bold text-sm tracking-[0.15em] uppercase py-4 mt-4 transition-colors duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 touch-manipulation"
                >
                  Continue to Shipping
                </button>
              </form>
            )}

            {/* Step 2: Shipping */}
            {step === 'shipping' && (
              <div className="space-y-5">
                <h2 className="font-serif text-xl text-cream mb-6">Select Shipping Method</h2>
                <fieldset>
                  <legend className="sr-only">Shipping method</legend>
                  <div className="space-y-3">
                    {SHIPPING_OPTIONS.map((opt) => (
                      <label
                        key={opt.id}
                        className={clsx(
                          'flex items-center gap-4 p-4 border rounded cursor-pointer transition-all duration-200 focus-within:ring-2 focus-within:ring-gold-400',
                          shipping === opt.id ? 'border-gold-500 bg-gold-500/5' : 'border-gold-800/20 hover:border-gold-700/40'
                        )}
                      >
                        <input
                          type="radio"
                          name="shipping"
                          value={opt.id}
                          checked={shipping === opt.id}
                          onChange={() => setShipping(opt.id)}
                          className="accent-gold-500 w-4 h-4"
                          aria-label={`${opt.label} — ${opt.sub} — ${opt.price === 0 ? 'Free' : '$' + opt.price}`}
                        />
                        <div className="flex-1">
                          <p className="text-cream/90 text-sm font-medium">{opt.label}</p>
                          <p className="text-cream/40 text-xs mt-0.5">{opt.sub}</p>
                          {opt.minOrder && <p className="text-gold-600/60 text-[10px] mt-0.5">Free on orders over ${opt.minOrder}</p>}
                        </div>
                        <span className={clsx('text-sm font-semibold tabular-nums', opt.price === 0 ? 'text-green-400' : 'text-cream/60')}>
                          {opt.price === 0 ? 'Free' : `$${opt.price}`}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="flex gap-4 mt-8">
                  <button
                    type="button"
                    onClick={() => setStep('info')}
                    className="flex-1 border border-gold-800/30 text-cream/60 text-sm tracking-widest uppercase py-3.5 hover:border-gold-600/50 hover:text-cream/80 transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('payment')}
                    className="flex-[2] bg-gold-500 hover:bg-gold-400 text-ink-950 font-bold text-sm tracking-[0.15em] uppercase py-3.5 transition-colors duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 touch-manipulation"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 'payment' && (
              <form onSubmit={handlePaySubmit} noValidate aria-label="Payment information" className="space-y-5">
                <h2 className="font-serif text-xl text-cream mb-6">Payment</h2>

                {/* Payment method selector */}
                <fieldset className="mb-6">
                  <legend className="text-cream/50 text-xs tracking-widest uppercase mb-3 block">Payment Method</legend>
                  <div className="grid grid-cols-4 gap-2" role="group">
                    {([
                      { id: 'card' as PayMethod, label: 'Card' },
                      { id: 'paypal' as PayMethod, label: 'PayPal' },
                      { id: 'alipay' as PayMethod, label: 'Alipay' },
                      { id: 'wechat' as PayMethod, label: 'WeChat' },
                    ]).map(({ id, label }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPayMethod(id)}
                        aria-pressed={payMethod === id}
                        className={clsx(
                          'py-3 text-xs font-bold tracking-wider uppercase border rounded transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                          payMethod === id
                            ? 'bg-gold-500 border-gold-500 text-ink-950'
                            : 'border-gold-800/30 text-cream/50 hover:border-gold-600/50'
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {payMethod === 'card' && (
                  <div className="space-y-4 p-5 bg-ink-800/30 border border-gold-800/15 rounded-sm">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-cream/50 text-xs tracking-widest uppercase">Card Details</p>
                      <div className="flex gap-1.5" aria-label="Accepted cards">
                        {['VISA', 'MC', 'AMEX'].map((c) => (
                          <span key={c} className={clsx(
                            'text-[9px] font-bold px-1.5 py-0.5 border rounded-sm transition-colors',
                            cardType === c ? 'border-gold-500 text-gold-400 bg-gold-500/10' : 'border-gold-800/20 text-cream/20'
                          )}>
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cardNum" className="block text-cream/40 text-xs uppercase tracking-wide mb-1.5">
                        Card Number
                      </label>
                      <input
                        id="cardNum"
                        type="text"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        name="cc-number"
                        value={cardNum}
                        onChange={(e) => setCardNum(formatCard(e.target.value))}
                        placeholder="1234 5678 9012 3456"
                        spellCheck={false}
                        aria-describedby={errors.cardNum ? 'cardNum-error' : undefined}
                        aria-invalid={!!errors.cardNum}
                        className={clsx(
                          'w-full bg-ink-800 border text-cream/80 placeholder-cream/15 text-sm px-4 py-3 rounded font-mono tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                          errors.cardNum ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                        )}
                      />
                      {errors.cardNum && <p id="cardNum-error" className="text-red-400 text-xs mt-1" role="alert">{errors.cardNum}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="block text-cream/40 text-xs uppercase tracking-wide mb-1.5">
                          Expiry Date
                        </label>
                        <input
                          id="expiry"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          name="cc-exp"
                          value={expiry}
                          onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                          placeholder="MM/YY"
                          spellCheck={false}
                          aria-invalid={!!errors.expiry}
                          className={clsx(
                            'w-full bg-ink-800 border text-cream/80 placeholder-cream/15 text-sm px-4 py-3 rounded font-mono tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                            errors.expiry ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                          )}
                        />
                        {errors.expiry && <p className="text-red-400 text-xs mt-1" role="alert">{errors.expiry}</p>}
                      </div>
                      <div>
                        <label htmlFor="cvv" className="block text-cream/40 text-xs uppercase tracking-wide mb-1.5">
                          CVV
                        </label>
                        <input
                          id="cvv"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          name="cc-csc"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="•••"
                          spellCheck={false}
                          aria-invalid={!!errors.cvv}
                          className={clsx(
                            'w-full bg-ink-800 border text-cream/80 placeholder-cream/15 text-sm px-4 py-3 rounded font-mono tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-colors',
                            errors.cvv ? 'border-red-500/60' : 'border-gold-800/30 focus-visible:border-gold-400'
                          )}
                        />
                        {errors.cvv && <p className="text-red-400 text-xs mt-1" role="alert">{errors.cvv}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cardName" className="block text-cream/40 text-xs uppercase tracking-wide mb-1.5">
                        Cardholder Name
                      </label>
                      <input
                        id="cardName"
                        type="text"
                        autoComplete="cc-name"
                        name="cc-name"
                        spellCheck={false}
                        placeholder="As shown on card…"
                        className="w-full bg-ink-800 border border-gold-800/30 text-cream/80 placeholder-cream/15 text-sm px-4 py-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>
                )}

                {payMethod !== 'card' && (
                  <div className="p-8 bg-ink-800/30 border border-gold-800/15 rounded-sm text-center">
                    <p className="text-cream/50 text-sm">
                      You will be redirected to{' '}
                      <strong className="text-cream/80">
                        {payMethod === 'paypal' ? 'PayPal' : payMethod === 'alipay' ? 'Alipay' : 'WeChat Pay'}
                      </strong>{' '}
                      to complete your purchase securely.
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-2 text-cream/25 text-xs mt-2">
                  <Lock size={11} aria-hidden="true" />
                  <span>Your payment information is encrypted and never stored on our servers.</span>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="flex-1 border border-gold-800/30 text-cream/60 text-sm tracking-widest uppercase py-3.5 hover:border-gold-600/50 hover:text-cream/80 transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className={clsx(
                      'flex-[2] flex items-center justify-center gap-3 font-bold text-sm tracking-[0.15em] uppercase py-4 transition-all duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 touch-manipulation',
                      loading
                        ? 'bg-gold-700 text-ink-950/60 cursor-wait'
                        : 'bg-gold-500 hover:bg-gold-400 text-ink-950 hover:shadow-[0_0_30px_rgba(184,134,11,0.4)]'
                    )}
                    aria-busy={loading}
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-ink-950/30 border-t-ink-950 rounded-full animate-spin" aria-hidden="true" />
                        Processing…
                      </>
                    ) : (
                      <>
                        <Lock size={15} aria-hidden="true" />
                        Place Order · ${total.toFixed(2)}
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Order summary sidebar */}
          <aside className="lg:col-span-2" aria-label="Order summary">
            <div className="sticky top-28 bg-ink-900/50 border border-gold-800/15 rounded-sm p-5">
              <h2 className="font-serif text-lg text-cream mb-5">Order Summary</h2>

              {items.length === 0 ? (
                <p className="text-cream/30 text-sm text-center py-4">Your cart is empty</p>
              ) : (
                <ul className="space-y-4 mb-5" role="list">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-3">
                      <div className="w-14 h-14 rounded-sm overflow-hidden bg-ink-800 flex-shrink-0">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-cream/80 text-xs font-medium truncate">{product.name}</p>
                        <p className="text-cream/35 text-xs mt-0.5">Qty: {quantity}</p>
                      </div>
                      <span className="text-cream/70 text-sm tabular-nums flex-shrink-0">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="border-t border-gold-800/15 pt-4 space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-cream/40">Subtotal</span>
                  <span className="text-cream/70 tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-cream/40">Shipping</span>
                  <span className={clsx('tabular-nums', shippingCost === 0 ? 'text-green-400' : 'text-cream/70')}>
                    {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-cream/40">Tax (8%)</span>
                  <span className="text-cream/70 tabular-nums">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-gold-800/15">
                  <span className="text-cream/70 font-medium">Total</span>
                  <span className="text-gold-400 font-serif text-xl tabular-nums">${total.toFixed(2)} USD</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-5 pt-4 border-t border-gold-800/10">
                <Lock size={11} className="text-cream/20 flex-shrink-0" aria-hidden="true" />
                <p className="text-cream/25 text-xs">Secure checkout · 30-day returns · Worldwide shipping</p>
              </div>

              {/* Payment logos */}
              <div className="flex items-center gap-1.5 flex-wrap mt-4" aria-label="Accepted payment methods">
                {['VISA', 'MC', 'AMEX', 'PayPal', 'Alipay', 'WeChat'].map((m) => (
                  <span key={m} className="bg-ink-800 border border-gold-800/20 text-cream/25 text-[9px] font-bold px-2 py-0.5 rounded-sm">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
