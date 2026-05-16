import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'WebCraft Studio | Premium Web Design Agency',
  description: 'We create premium websites for businesses that want to look professional, attract customers, and increase sales. Starting at $500. Contact us on WhatsApp.',
  keywords: ['web design', 'website design', 'business website', 'professional website', 'web agency', 'affordable website', 'landing page', 'SEO'],
  authors: [{ name: 'WebCraft Studio' }],
  creator: 'WebCraft Studio',
  openGraph: {
    title: 'WebCraft Studio | Premium Web Design Agency',
    description: 'We create premium websites for businesses that want to look professional, attract customers, and increase sales.',
    url: 'https://webcraftstudio.com',
    siteName: 'WebCraft Studio',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebCraft Studio | Premium Web Design Agency',
    description: 'Premium websites for businesses. Starting at $500.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'WebCraft Studio',
              description: 'Premium web design agency for businesses',
              telephone: '+14587870277',
              priceRange: '$$',
              serviceType: 'Web Design',
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-dark-950 text-white antialiased`}>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#1a1b24',
              color: '#fff',
              border: '1px solid rgba(228,174,50,0.3)',
            },
          }}
        />
        {children}
      </body>
    </html>
  )
}
