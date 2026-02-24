'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Star, ShoppingBag, Heart } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import type { Product } from '@/lib/products'
import clsx from 'clsx'

interface ProductCardProps {
  product: Product
  className?: string
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCartStore()

  return (
    <article
      className={clsx(
        'group relative bg-ink-900/50 border border-gold-800/15 rounded-sm overflow-hidden hover:border-gold-600/40 transition-all duration-500',
        className
      )}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-ink-800">
        <Link
          href={`/products/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block w-full h-full"
        >
          <Image
            src={product.images[0]}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-ink-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5" aria-label="Product badges">
          {product.isNew && (
            <span className="bg-gold-500 text-ink-950 text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-sm">
              New
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-red-900/80 text-red-200 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-sm">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-8 h-8 bg-ink-950/60 backdrop-blur-sm rounded-full flex items-center justify-center text-cream/40 hover:text-gold-400 opacity-0 group-hover:opacity-100 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          <Heart size={14} aria-hidden="true" />
        </button>

        {/* Quick add */}
        <button
          type="button"
          onClick={() => addItem(product)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 left-3 right-3 bg-gold-500/95 hover:bg-gold-400 text-ink-950 text-xs font-bold tracking-widest uppercase py-2.5 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 touch-manipulation"
        >
          <ShoppingBag size={14} aria-hidden="true" />
          Add to Cart
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="text-gold-600 text-[10px] tracking-[0.2em] uppercase mb-1">
          {product.categoryLabel} · {product.origin}
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="block text-cream/90 font-serif text-base leading-snug hover:text-gold-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded text-pretty"
        >
          {product.name}
        </Link>
        <p className="text-cream/40 text-xs mt-1.5 line-clamp-2">{product.description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2.5">
          <div className="flex items-center gap-0.5" role="img" aria-label={`Rating: ${product.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={11}
                className={i < Math.floor(product.rating) ? 'text-gold-500 fill-gold-500' : 'text-gold-800/30'}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-cream/30 text-xs tabular-nums">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2.5 mt-3">
          <span className="text-gold-400 font-serif text-lg tabular-nums">${product.price}</span>
          {product.originalPrice && (
            <span className="text-cream/25 text-sm line-through tabular-nums">${product.originalPrice}</span>
          )}
          <span className="text-cream/30 text-xs">USD</span>
        </div>
      </div>
    </article>
  )
}
