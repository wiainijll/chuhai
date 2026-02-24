'use client'

import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Star, ShoppingBag, Heart, ArrowLeft, Shield, Truck, RefreshCw, Minus, Plus } from 'lucide-react'
import { getProductBySlug, PRODUCTS } from '@/lib/products'
import { useCartStore } from '@/lib/store'
import ProductCard from '@/components/ProductCard'
import clsx from 'clsx'

interface Props {
  params: { slug: string }
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const { addItem } = useCartStore()
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [added, setAdded] = useState(false)

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs text-cream/30" role="list">
            <li><Link href="/" className="hover:text-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/products" className="hover:text-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded">Collection</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-cream/50 truncate max-w-[200px]" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <div className="space-y-3">
            <div className="relative aspect-square bg-ink-800 rounded-sm overflow-hidden">
              <Image
                src={product.images[activeImg] ?? product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
                fetchPriority="high"
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-gold-500 text-ink-950 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-sm">
                  New Arrival
                </span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3" role="tablist" aria-label="Product images">
                {product.images.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={activeImg === i}
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setActiveImg(i)}
                    className={clsx(
                      'relative w-20 h-20 rounded-sm overflow-hidden border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                      activeImg === i ? 'border-gold-500' : 'border-gold-800/20 hover:border-gold-700/50'
                    )}
                  >
                    <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            <p className="text-gold-600 text-[10px] tracking-[0.3em] uppercase mb-2">
              {product.categoryLabel} · {product.origin}
            </p>
            <h1 className="font-serif text-3xl lg:text-4xl text-cream leading-tight text-pretty">{product.name}</h1>
            <p className="text-cream/40 font-serif text-lg italic mt-1">{product.nameZh}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-0.5" role="img" aria-label={`Rating: ${product.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className={i < Math.floor(product.rating) ? 'text-gold-500 fill-gold-500' : 'text-gold-800/30'} aria-hidden="true" />
                ))}
              </div>
              <span className="text-cream/50 text-sm">{product.rating}</span>
              <span className="text-cream/25 text-sm">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-6">
              <span className="text-gold-400 font-serif text-4xl tabular-nums">${product.price}</span>
              {product.originalPrice && (
                <span className="text-cream/25 text-xl line-through tabular-nums">${product.originalPrice}</span>
              )}
              <span className="text-cream/30 text-sm">USD</span>
            </div>

            <p className="text-cream/55 text-sm leading-relaxed mt-5 text-pretty">{product.description}</p>

            {/* Key specs */}
            <div className="grid grid-cols-3 gap-3 mt-6 p-4 bg-ink-800/40 border border-gold-800/15 rounded-sm">
              {[
                { label: 'Origin', value: product.origin.split(',')[0] },
                { label: 'Quantity', value: product.quantity },
                { label: 'Burn Time', value: product.burnTime },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="text-cream/30 text-[10px] tracking-widest uppercase">{label}</p>
                  <p className="text-cream/80 text-xs mt-0.5 font-medium">{value}</p>
                </div>
              ))}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center border border-gold-800/30 rounded" role="group" aria-label="Quantity">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-11 flex items-center justify-center text-cream/50 hover:text-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-l"
                >
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span className="w-10 text-center text-cream tabular-nums text-sm" aria-label={`Quantity: ${qty}`}>
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-11 flex items-center justify-center text-cream/50 hover:text-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-r"
                >
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                aria-live="polite"
                className={clsx(
                  'flex-1 flex items-center justify-center gap-2.5 font-bold text-sm tracking-[0.12em] uppercase py-3.5 transition-all duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 touch-manipulation',
                  product.inStock
                    ? added
                      ? 'bg-green-700 text-green-100'
                      : 'bg-gold-500 hover:bg-gold-400 text-ink-950 hover:shadow-[0_0_30px_rgba(184,134,11,0.4)]'
                    : 'bg-ink-700 text-cream/30 cursor-not-allowed'
                )}
              >
                <ShoppingBag size={16} aria-hidden="true" />
                {!product.inStock ? 'Out of Stock' : added ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>

              <button
                type="button"
                aria-label="Add to wishlist"
                className="w-11 h-11 flex items-center justify-center border border-gold-800/30 text-cream/40 hover:text-gold-400 hover:border-gold-600/40 transition-colors duration-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <Heart size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: Shield, label: 'Authenticated', sub: 'Expert certified' },
                { icon: Truck, label: 'Free Shipping', sub: 'Orders over $150' },
                { icon: RefreshCw, label: '30-Day Returns', sub: 'No questions asked' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5 p-3 bg-ink-800/30 rounded-sm border border-gold-800/10">
                  <Icon size={16} className="text-gold-600" aria-hidden="true" />
                  <p className="text-cream/70 text-xs font-medium">{label}</p>
                  <p className="text-cream/30 text-[10px]">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Details tabs */}
        <div className="mt-16 border-t border-gold-800/15 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Long description */}
            <div>
              <h2 className="font-serif text-2xl text-cream mb-5">About This Product</h2>
              <p className="text-cream/55 leading-relaxed text-pretty">{product.longDescription}</p>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="font-serif text-2xl text-cream mb-5">Specifications</h2>
              <dl className="space-y-3">
                {product.details.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 border-b border-gold-800/10">
                    <dt className="text-cream/40 text-sm">{label}</dt>
                    <dd className="text-cream/80 text-sm font-medium text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews.length > 0 && (
          <section className="mt-16 border-t border-gold-800/15 pt-12" aria-labelledby="reviews-section">
            <h2 id="reviews-section" className="font-serif text-2xl text-cream mb-8">
              Customer Reviews ({product.reviewCount})
            </h2>

            {/* Rating summary */}
            <div className="flex items-center gap-6 mb-8 p-6 bg-ink-800/30 border border-gold-800/15 rounded-sm">
              <div className="text-center">
                <p className="text-gold-400 font-serif text-5xl tabular-nums">{product.rating}</p>
                <div className="flex items-center gap-0.5 justify-center mt-1" role="img" aria-label={`${product.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-gold-500 fill-gold-500' : 'text-gold-800/30'} aria-hidden="true" />
                  ))}
                </div>
                <p className="text-cream/30 text-xs mt-1">{product.reviewCount} reviews</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {product.reviews.map((review, i) => (
                <blockquote key={i} className="bg-ink-800/30 border border-gold-800/10 rounded-sm p-6">
                  <div className="flex items-center gap-0.5 mb-3" role="img" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} size={12} className="text-gold-500 fill-gold-500" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-cream/65 text-sm leading-relaxed italic text-pretty">&ldquo;{review.comment}&rdquo;</p>
                  <footer className="flex items-center justify-between mt-4 pt-4 border-t border-gold-800/10">
                    <cite className="not-italic">
                      <p className="text-cream/70 text-sm font-medium">{review.author}</p>
                      <p className="text-cream/30 text-xs">{review.country}</p>
                    </cite>
                    <time className="text-cream/25 text-xs" dateTime={review.date}>
                      {new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(review.date))}
                    </time>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-gold-800/15 pt-12" aria-labelledby="related-heading">
            <h2 id="related-heading" className="font-serif text-2xl text-cream mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
