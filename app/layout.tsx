import type { Metadata, Viewport } from 'next'
import { Newsreader, Hanken_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { RevealObserver } from '@/components/reveal-observer'
import { site } from '@/lib/site'
import './globals.css'

const display = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
})

const body = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const title = 'Ataúdes Madrid · Fabricantes de ataúdes finos de madera en Uruapan, Michoacán'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: '%s · Ataúdes Madrid' },
  description: site.description,
  keywords: [
    'ataúdes de madera',
    'fabricante de ataúdes',
    'ataúdes finos',
    'ataúdes Uruapan',
    'ataúdes Michoacán',
    'ataúdes para funerarias',
    'ataúd de caoba',
    'ataúd de encino',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'Ataúd Cardenal de Ataúdes Madrid sobre fondo oscuro' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.description,
    images: ['/images/og.jpg'],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#15100b',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'Manufacturer'],
  '@id': `${site.url}/#negocio`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/images/og.jpg`,
  email: site.email,
  telephone: site.phones.map((p) => p.tel),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: `${site.address.locality}, ${site.address.city}`,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
    ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
  },
  areaServed: 'MX',
  sameAs: [site.social.facebook],
  makesOffer: {
    '@type': 'Offer',
    itemOffered: { '@type': 'Product', name: 'Ataúdes finos de madera · Línea Fina' },
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Activa las animaciones de entrada solo si hay JavaScript */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-crema"
        >
          Saltar al contenido
        </a>
        {children}
        <RevealObserver />
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}
