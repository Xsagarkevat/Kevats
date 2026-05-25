import type { Metadata } from 'next'
import { Space_Grotesk, Space_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'KEVATS | AI-Powered Digital Transformation & Growth Partner',
  description:
    'KEVATS helps businesses, startups, creators, and enterprises accelerate growth through AI automation, digital infrastructure, branding, content production, and performance-driven systems.',
  keywords: [
    'AI automation',
    'digital transformation',
    'web development',
    'branding',
    'growth partner',
    'KEVATS',
    'Mumbai',
    'India',
  ],
  authors: [{ name: 'KEVATS', url: 'https://kevats.com' }],
  creator: 'KEVATS',
  publisher: 'KEVATS',
  metadataBase: new URL('https://kevats.com'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://kevats.com',
    siteName: 'KEVATS',
    title: 'KEVATS | AI-Powered Digital Transformation & Growth Partner',
    description:
      'Build. Automate. Scale. KEVATS delivers AI automation, web solutions, branding, and digital growth systems for modern businesses.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'KEVATS - AI-Powered Digital Transformation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KEVATS | AI-Powered Digital Transformation',
    description: 'Build. Automate. Scale. — AI-powered growth partner for modern businesses.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${spaceMono.variable} font-sans antialiased bg-background text-foreground overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  )
}
