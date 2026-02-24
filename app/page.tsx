import Link from 'next/link'
import Image from 'next/image'
import { Star, ArrowRight, Shield, Leaf, Globe, Award } from 'lucide-react'
import { getFeaturedProducts, CATEGORIES } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

const MARQUEE_ITEMS = [
  'Free Worldwide Shipping on Orders Over $150',
  'CITES-Certified Authentic Agarwood',
  'Sustainably & Ethically Sourced',
  'Expert Authentication on Every Piece',
  '100% Satisfaction Guarantee',
  'Rare Kynam Available — Limited Stock',
]

const TESTIMONIALS = [
  {
    author: 'Jonathan M.',
    country: 'United States',
    stars: 5,
    text: 'The finest agarwood I have encountered outside of Japan. The craftsmanship and authenticity are unmistakable. Chen Xiang has become my only trusted source.',
    product: 'Vietnam Premium Sticks',
  },
  {
    author: 'Sophie L.',
    country: 'France',
    stars: 5,
    text: "As a perfumer specializing in oud-based fragrances, I have sampled agarwood from across the globe. Chen Xiang's chips are consistently exceptional — pure, complex, and authentic.",
    product: 'Kynam Grade Chips',
  },
  {
    author: 'Kenji T.',
    country: 'Japan',
    stars: 5,
    text: 'I practice kodo, the Japanese art of incense appreciation. The quality here rivals pieces I have encountered in Kyoto auction houses. Remarkable.',
    product: 'Cambodia Wild Coils',
  },
]

const USP_ITEMS = [
  {
    icon: Shield,
    title: 'Expert Authentication',
    description: 'Every piece is examined by our master authenticator with over 25 years of experience identifying and grading premium agarwood.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Sourcing',
    description: 'We partner exclusively with CITES-licensed suppliers and certified plantations that practice responsible, regenerative harvesting.',
  },
  {
    icon: Globe,
    title: 'Worldwide Delivery',
    description: 'Secure, fully insured express shipping to over 80 countries, with temperature-controlled packaging to preserve fragrance integrity.',
  },
  {
    icon: Award,
    title: 'Authenticity Guarantee',
    description: 'Every purchase includes a signed certificate of authenticity. Not satisfied? Full refund within 30 days, no questions asked.',
  },
]

export default function HomePage() {
  const featured = getFeaturedProducts()

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        aria-label="Hero"
      >
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950" aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(184,134,11,0.25) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 20% 80%, rgba(58,42,4,0.5) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />

        {/* Decorative Chinese character */}
        <div
          className="absolute right-8 top-1/2 -translate-y-1/2 text-gold-900/10 font-serif select-none pointer-events-none hidden lg:block"
          style={{ fontSize: '32rem', lineHeight: 1 }}
          aria-hidden="true"
        >
          香
        </div>

        {/* Floating incense image */}
        <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[40vw] max-w-xl opacity-30 hidden lg:block pointer-events-none" aria-hidden="true">
          <div className="relative aspect-[3/4] animate-float">
            <Image
              src="https://images.unsplash.com/photo-1617791160588-241658ad0a23?w=800&q=80"
              alt=""
              fill
              sizes="40vw"
              className="object-cover rounded-sm"
              priority
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-transparent to-transparent" />
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
          <div className="max-w-2xl">
            <p className="text-gold-500 text-xs tracking-[0.4em] uppercase mb-6 animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'both', opacity: 0 }}>
              Est. 2010 · Rare Agarwood · Worldwide
            </p>
            <h1 className="animate-fade-up font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-pretty" style={{ animationDelay: '0.25s', animationFillMode: 'both', opacity: 0 }}>
              <span className="gold-shimmer">Ancient Wisdom,</span>
              <br />
              <span className="text-cream">Eternal Fragrance</span>
            </h1>
            <p className="animate-fade-up text-cream/50 text-lg mt-6 leading-relaxed max-w-lg text-pretty" style={{ animationDelay: '0.4s', animationFillMode: 'both', opacity: 0 }}>
              The world&rsquo;s most exceptional agarwood, hand-selected from the ancient forests of Vietnam, Cambodia, Malaysia, and beyond. Authenticated. Ethical. Extraordinary.
            </p>
            <div className="animate-fade-up flex flex-col sm:flex-row gap-4 mt-10" style={{ animationDelay: '0.55s', animationFillMode: 'both', opacity: 0 }}>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-ink-950 font-bold text-sm tracking-[0.15em] uppercase px-8 py-4 transition-all duration-300 hover:shadow-[0_0_30px_rgba(184,134,11,0.4)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 touch-manipulation"
              >
                Explore Collection
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 border border-gold-600/40 text-gold-400 hover:bg-gold-400/10 text-sm tracking-[0.15em] uppercase px-8 py-4 transition-all duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                Our Heritage
              </Link>
            </div>

            {/* Social proof */}
            <div className="animate-fade-up flex items-center gap-6 mt-12 pt-8 border-t border-gold-800/20" style={{ animationDelay: '0.7s', animationFillMode: 'both', opacity: 0 }}>
              {[
                { value: '10,000+', label: 'Customers' },
                { value: '80+', label: 'Countries' },
                { value: '4.9★', label: 'Avg. Rating' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-gold-400 font-serif text-2xl tabular-nums">{value}</p>
                  <p className="text-cream/30 text-xs tracking-widest uppercase mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
          <div className="w-px h-16 bg-gradient-to-b from-gold-600/0 via-gold-600/60 to-gold-600/0 animate-float" />
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-gold-600/10 border-y border-gold-700/20 py-3 overflow-hidden" aria-label="Announcements">
        <div className="flex animate-marquee whitespace-nowrap" aria-hidden="true">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 px-6">
              <span className="text-gold-400/80 text-xs tracking-[0.2em] uppercase">{item}</span>
              <span className="text-gold-700/40 text-sm">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28" aria-labelledby="featured-heading">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-3">Curated Selection</p>
            <h2 id="featured-heading" className="font-serif text-3xl lg:text-4xl text-cream text-pretty">
              Featured Collection
            </h2>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-2 text-gold-400 text-sm tracking-widest uppercase hover:gap-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
          >
            View All <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="bg-ink-900/40 border-y border-gold-800/15" aria-labelledby="heritage-heading">
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800&q=80"
                alt="Ancient agarwood forest in Vietnam — the source of our premium incense"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" aria-hidden="true" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-gold-400/90 font-serif text-2xl italic">千年沉香</p>
                <p className="text-cream/50 text-xs tracking-widest mt-1">A Thousand Years of Agarwood</p>
              </div>
            </div>

            <div>
              <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-4">Our Heritage</p>
              <h2 id="heritage-heading" className="font-serif text-3xl lg:text-4xl text-cream leading-tight text-pretty">
                Where Ancient Forest Meets Modern Connoisseurship
              </h2>
              <div className="space-y-4 mt-6 text-cream/55 leading-relaxed">
                <p>
                  Agarwood — known as <em>Chen Xiang</em> (沉香) in Chinese, meaning &ldquo;sinking fragrance&rdquo; — is formed over decades when the Aquilaria tree responds to stress by producing a dense, dark resin. The result is one of the world&rsquo;s most complex and revered aromatic substances.
                </p>
                <p>
                  Since 2010, Chen Xiang Chuhai has worked directly with forest cooperatives and licensed harvesters across Southeast Asia. We never use intermediaries, ensuring full traceability, authentic quality, and fair compensation for the communities who steward these precious forests.
                </p>
                <p>
                  Every piece in our collection is authenticated by our master specialist and comes with full CITES documentation — because provenance is everything.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 mt-8 border-b border-gold-600/40 text-gold-400 text-sm tracking-[0.12em] uppercase pb-1 hover:border-gold-400 hover:gap-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
              >
                Read Our Full Story <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28" aria-labelledby="categories-heading">
        <div className="text-center mb-12">
          <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-3">Browse By Category</p>
          <h2 id="categories-heading" className="font-serif text-3xl lg:text-4xl text-cream">
            The Complete Collection
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group relative aspect-square bg-ink-800/60 border border-gold-800/15 rounded-sm overflow-hidden hover:border-gold-600/40 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold-900/20 to-ink-950/60 group-hover:opacity-70 transition-opacity duration-500" aria-hidden="true" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <span className="text-gold-600/50 font-serif text-5xl mb-2" aria-hidden="true">
                  {cat.id === 'sticks' ? '卍' : cat.id === 'coils' ? '◎' : cat.id === 'chips' ? '◆' : '✦'}
                </span>
                <h3 className="text-cream/90 font-serif text-lg leading-tight text-pretty">{cat.label}</h3>
                <p className="text-cream/40 text-xs mt-1 hidden sm:block">{cat.labelZh}</p>
                <span className="mt-3 text-gold-400 text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* USPs */}
      <section className="bg-ink-900/40 border-y border-gold-800/15 py-16 lg:py-20" aria-labelledby="usp-heading">
        <div className="max-w-7xl mx-auto px-6">
          <h2 id="usp-heading" className="sr-only">Why Choose Chen Xiang</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {USP_ITEMS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gold-600/30 flex items-center justify-center text-gold-500 animate-glow">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg text-cream">{title}</h3>
                <p className="text-cream/40 text-sm leading-relaxed text-pretty">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28" aria-labelledby="reviews-heading">
        <div className="text-center mb-12">
          <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-3">Connoisseur Reviews</p>
          <h2 id="reviews-heading" className="font-serif text-3xl lg:text-4xl text-cream text-pretty">
            Voices of Our Community
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ author, country, stars, text, product }) => (
            <blockquote
              key={author}
              className="bg-ink-900/50 border border-gold-800/15 rounded-sm p-7 flex flex-col gap-4"
            >
              <div className="flex items-center gap-0.5" role="img" aria-label={`${stars} out of 5 stars`}>
                {Array.from({ length: stars }).map((_, i) => (
                  <Star key={i} size={13} className="text-gold-500 fill-gold-500" aria-hidden="true" />
                ))}
              </div>
              <p className="text-cream/70 text-sm leading-relaxed italic text-pretty">&ldquo;{text}&rdquo;</p>
              <footer className="flex items-center justify-between mt-auto pt-4 border-t border-gold-800/15">
                <div>
                  <cite className="text-cream/80 text-sm font-medium not-italic">{author}</cite>
                  <p className="text-cream/30 text-xs mt-0.5">{country}</p>
                </div>
                <span className="text-cream/25 text-xs italic">{product}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-ink-950 via-gold-900/20 to-ink-950 border-y border-gold-700/20 py-20" aria-labelledby="cta-heading">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold-500/70 text-xs tracking-[0.4em] uppercase mb-4">Rare & Authentic</p>
          <h2 id="cta-heading" className="font-serif text-4xl lg:text-5xl text-cream text-pretty">
            Begin Your Agarwood Journey
          </h2>
          <p className="text-cream/45 mt-5 text-lg max-w-xl mx-auto text-pretty">
            Explore our curated collection of the world&rsquo;s finest agarwood — from everyday incense sticks to museum-quality Kynam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-ink-950 font-bold text-sm tracking-[0.15em] uppercase px-10 py-4 transition-all duration-300 hover:shadow-[0_0_40px_rgba(184,134,11,0.5)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 touch-manipulation"
            >
              Shop the Collection
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/products?category=chips"
              className="inline-flex items-center justify-center gap-2 border border-gold-600/40 text-gold-400 hover:bg-gold-400/10 text-sm tracking-[0.15em] uppercase px-10 py-4 transition-colors duration-300 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              Explore Wood Chips
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
