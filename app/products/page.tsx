'use client'

import { useState, useMemo } from 'react'
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '@/lib/products'
import ProductCard from '@/components/ProductCard'
import clsx from 'clsx'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'newest', label: 'Newest' },
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sort, setSort] = useState('featured')
  const [priceMax, setPriceMax] = useState(500)
  const [filterOpen, setFilterOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false
      if (p.price > priceMax) return false
      return true
    })

    switch (sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break
      case 'newest': list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
    }

    return list
  }, [selectedCategory, sort, priceMax])

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-3">The Collection</p>
        <h1 className="font-serif text-4xl lg:text-5xl text-cream text-pretty">
          Rare Agarwood &amp; Incense
        </h1>
        <p className="text-cream/40 mt-3 max-w-xl text-pretty">
          Every piece authenticated, ethically sourced, and shipped worldwide.
        </p>
      </div>

      {/* Filters bar */}
      <div className="sticky top-16 z-30 bg-ink-950/95 backdrop-blur-md border-y border-gold-800/15">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4 overflow-x-auto scrollbar-none">
          {/* Category pills */}
          <div className="flex items-center gap-2 flex-1" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={clsx(
                'whitespace-nowrap text-xs tracking-widest uppercase px-4 py-2 rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                selectedCategory === 'all'
                  ? 'bg-gold-500 border-gold-500 text-ink-950 font-bold'
                  : 'border-gold-800/30 text-cream/50 hover:border-gold-600/50 hover:text-cream/80'
              )}
              aria-pressed={selectedCategory === 'all'}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={clsx(
                  'whitespace-nowrap text-xs tracking-widest uppercase px-4 py-2 rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
                  selectedCategory === cat.id
                    ? 'bg-gold-500 border-gold-500 text-ink-950 font-bold'
                    : 'border-gold-800/30 text-cream/50 hover:border-gold-600/50 hover:text-cream/80'
                )}
                aria-pressed={selectedCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="relative flex-shrink-0">
            <label htmlFor="sort-select" className="sr-only">Sort by</label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none bg-ink-800 border border-gold-800/30 text-cream/60 text-xs tracking-wide uppercase pl-3 pr-8 py-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cream/40 pointer-events-none" aria-hidden="true" />
          </div>

          {/* Filter toggle */}
          <button
            type="button"
            onClick={() => setFilterOpen(!filterOpen)}
            aria-expanded={filterOpen}
            aria-controls="filter-panel"
            className="flex items-center gap-2 text-cream/50 hover:text-gold-400 text-xs tracking-widest uppercase border border-gold-800/30 px-3 py-2 rounded flex-shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            <SlidersHorizontal size={13} aria-hidden="true" />
            Filter
          </button>
        </div>

        {/* Expandable filter panel */}
        <div
          id="filter-panel"
          className={clsx(
            'overflow-hidden transition-all duration-300',
            filterOpen ? 'max-h-40' : 'max-h-0'
          )}
        >
          <div className="max-w-7xl mx-auto px-6 pb-4">
            <div className="flex items-center gap-6 pt-3 border-t border-gold-800/10">
              <div className="flex items-center gap-4">
                <label htmlFor="price-range" className="text-cream/40 text-xs tracking-widest uppercase whitespace-nowrap">
                  Max Price: <span className="text-gold-400 tabular-nums">${priceMax}</span>
                </label>
                <input
                  id="price-range"
                  type="range"
                  min={30}
                  max={500}
                  step={10}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-32 accent-gold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                  aria-valuenow={priceMax}
                  aria-valuemin={30}
                  aria-valuemax={500}
                  aria-label="Maximum price filter"
                />
              </div>
              {priceMax < 500 && (
                <button
                  type="button"
                  onClick={() => setPriceMax(500)}
                  className="flex items-center gap-1 text-cream/30 hover:text-cream/60 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                  aria-label="Clear price filter"
                >
                  <X size={12} aria-hidden="true" /> Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 mt-8">
        <p className="text-cream/30 text-xs tracking-widest uppercase mb-6" aria-live="polite" aria-atomic="true">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-24" role="status">
            <p className="font-serif text-2xl text-cream/30">No products found</p>
            <p className="text-cream/20 text-sm mt-2">Try adjusting your filters</p>
            <button
              type="button"
              onClick={() => { setSelectedCategory('all'); setPriceMax(500) }}
              className="mt-6 text-gold-400 text-sm border border-gold-400/30 px-6 py-2.5 rounded hover:bg-gold-400/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
