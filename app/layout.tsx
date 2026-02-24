import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'

export const metadata: Metadata = {
  title: {
    template: '%s | Chen Xiang — Premium Agarwood',
    default: 'Chen Xiang | World\'s Finest Agarwood Incense',
  },
  description:
    'Discover the world\'s rarest agarwood incense — ethically sourced from Vietnam, Cambodia, Malaysia & more. Authenticated, CITES-compliant, worldwide shipping.',
  keywords: ['agarwood', 'incense', 'oud', 'luxury', '沉香', 'kynam', 'Vietnamese incense'],
  openGraph: {
    title: 'Chen Xiang | Premium Agarwood Incense',
    description: 'World\'s finest agarwood, authenticated & ethically sourced.',
    type: 'website',
    locale: 'en_US',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0C0904',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="grain bg-ink-950 text-cream min-h-screen">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <CartDrawer />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
