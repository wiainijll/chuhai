import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Leaf, Globe, Award, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Story | Chen Xiang',
  description: 'The story of Chen Xiang — dedicated to sharing the world\'s finest, most authentic agarwood with connoisseurs worldwide since 2010.',
}

const MILESTONES = [
  { year: '2010', event: 'Founded in Guangzhou, China, with a mission to bring authentic agarwood to global markets.' },
  { year: '2013', event: 'Established first direct partnership with licensed forest cooperatives in Vietnam\'s Nha Trang region.' },
  { year: '2015', event: 'Obtained CITES-certified trading licenses, ensuring full legal compliance for all species.' },
  { year: '2018', event: 'Launched our plantation partnership program in Borneo, supporting sustainable cultivation.' },
  { year: '2021', event: 'Reached 5,000 customers across 60 countries. Launched Japanese kodo incense accessories line.' },
  { year: '2024', event: 'Became the first cross-border agarwood retailer to achieve FSC chain-of-custody certification.' },
]

const VALUES = [
  {
    icon: Leaf,
    title: 'Sustainable Stewardship',
    description: 'We only work with CITES-licensed suppliers, FSC-certified plantations, and forest cooperatives that practice regenerative harvesting. Every purchase supports forest communities and reforestation.',
  },
  {
    icon: Award,
    title: 'Uncompromising Authenticity',
    description: 'Our master authenticator, with 25+ years of experience, personally examines every batch. Adulterated or misgraded product has never left our warehouse — and never will.',
  },
  {
    icon: Globe,
    title: 'Direct Sourcing',
    description: 'We have eliminated all intermediaries between forest and customer. This means better prices, full traceability, and a direct positive impact on the harvesters and their families.',
  },
  {
    icon: Clock,
    title: 'Respect for Tradition',
    description: 'Agarwood has been revered in Chinese, Japanese, Arabic, and Indian cultures for millennia. We honor this heritage by preserving traditional processing methods alongside modern quality standards.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-80 overflow-hidden" aria-label="About hero">
        <Image
          src="https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=1600&q=80"
          alt="Ancient agarwood forest — the source of Chen Xiang's premium incense"
          fill
          sizes="100vw"
          className="object-cover"
          priority
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/40 to-ink-950" aria-hidden="true" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-gold-500 text-[10px] tracking-[0.4em] uppercase mb-4">Est. 2010</p>
          <h1 className="font-serif text-4xl lg:text-6xl text-cream text-balance">
            Our Story
          </h1>
          <p className="text-cream/50 mt-4 max-w-2xl text-pretty">
            A decade of dedication to the world&rsquo;s most precious aromatic treasure
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28" aria-labelledby="mission-heading">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-4">Our Mission</p>
            <h2 id="mission-heading" className="font-serif text-3xl lg:text-4xl text-cream leading-tight text-pretty">
              Connecting the World to the Soul of Agarwood
            </h2>
            <div className="space-y-4 mt-6 text-cream/55 leading-relaxed text-pretty">
              <p>
                Agarwood — <em>Chen Xiang</em> (沉香) — is not merely incense. It is a gift from wounded trees: a dark, resinous substance formed when the Aquilaria tree, under stress from injury or disease, produces a miraculous transformation. Over years, sometimes decades, ordinary wood becomes one of the most complex and revered aromatic materials on earth.
              </p>
              <p>
                Chen Xiang Chuhai was founded in 2010 with a single obsession: to share the authentic wonder of this material with connoisseurs worldwide, without compromise, without adulteration, and with full transparency about origin and sustainability.
              </p>
              <p>
                Today, we serve customers in over 80 countries — from Japanese kodo practitioners and Arabic oud lovers to European perfumers and American meditation practitioners. All united by a shared appreciation for something ancient, rare, and extraordinary.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800&q=80"
              alt="Our master authenticator examining a piece of agarwood"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="sourcing" className="bg-ink-900/40 border-y border-gold-800/15 py-20 lg:py-28" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-3">What We Stand For</p>
            <h2 id="values-heading" className="font-serif text-3xl lg:text-4xl text-cream text-pretty">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-5 p-6 bg-ink-800/30 border border-gold-800/10 rounded-sm">
                <div className="w-10 h-10 rounded-full border border-gold-600/30 flex items-center justify-center text-gold-500 flex-shrink-0 mt-1">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-cream mb-2">{title}</h3>
                  <p className="text-cream/45 text-sm leading-relaxed text-pretty">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28" aria-labelledby="timeline-heading">
        <div className="text-center mb-14">
          <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-3">Our Journey</p>
          <h2 id="timeline-heading" className="font-serif text-3xl lg:text-4xl text-cream text-pretty">
            15 Years of Excellence
          </h2>
        </div>
        <ol className="relative max-w-3xl mx-auto space-y-8" role="list">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gold-800/20" aria-hidden="true" />
          {MILESTONES.map(({ year, event }) => (
            <li key={year} className="flex gap-8 pl-14 relative">
              <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-ink-900 border border-gold-700/30 flex items-center justify-center" aria-hidden="true">
                <div className="w-2 h-2 rounded-full bg-gold-500" />
              </div>
              <div>
                <span className="text-gold-500 font-mono text-sm tabular-nums">{year}</span>
                <p className="text-cream/60 text-sm leading-relaxed mt-1 text-pretty">{event}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Authenticity section */}
      <section id="authenticity" className="bg-ink-900/40 border-y border-gold-800/15 py-20" aria-labelledby="auth-heading">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold-600 text-[10px] tracking-[0.4em] uppercase mb-4">Our Guarantee</p>
          <h2 id="auth-heading" className="font-serif text-3xl lg:text-4xl text-cream text-pretty">
            Authenticity Is Not Optional
          </h2>
          <p className="text-cream/50 mt-5 leading-relaxed max-w-2xl mx-auto text-pretty">
            The agarwood market is plagued by adulterated products, mislabeling, and outright fraud. We exist because we refuse to accept this. Every product is authenticated by our master specialist, documented, and backed by our ironclad 30-day satisfaction guarantee.
          </p>
          <div id="certificates" className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {['CITES II Certified', 'FSC Certified', 'ISO 9001', '30-Day Guarantee'].map((cert) => (
              <div key={cert} className="p-4 border border-gold-700/25 rounded-sm text-center">
                <p className="text-gold-400/80 text-xs font-bold tracking-wider">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center" aria-label="Call to action">
        <h2 className="font-serif text-3xl text-cream text-pretty">
          Experience the Difference
        </h2>
        <p className="text-cream/45 mt-4 max-w-lg mx-auto text-pretty">
          Join over 10,000 connoisseurs in 80+ countries who have made Chen Xiang their trusted source for the world&rsquo;s finest agarwood.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2.5 mt-8 bg-gold-500 hover:bg-gold-400 text-ink-950 font-bold text-sm tracking-[0.15em] uppercase px-10 py-4 transition-all duration-300 hover:shadow-[0_0_30px_rgba(184,134,11,0.4)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
        >
          Shop the Collection
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </div>
  )
}
