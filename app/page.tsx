'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import Navbar from '@/components/kevats/Navbar'
import HeroSection from '@/components/kevats/HeroSection'
import AboutSection from '@/components/kevats/AboutSection'
import CoreDivisions from '@/components/kevats/CoreDivisions'
import ServicesGrid from '@/components/kevats/ServicesGrid'
import PricingSection from '@/components/kevats/PricingSection'
import WhyKevats from '@/components/kevats/WhyKevats'
import PortfolioSection from '@/components/kevats/PortfolioSection'
import TestimonialsSection from '@/components/kevats/TestimonialsSection'
import ProcessSection from '@/components/kevats/ProcessSection'
import ContactSection from '@/components/kevats/ContactSection'
import Footer from '@/components/kevats/Footer'
import {
  CustomCursor,
  LoadingScreen,
  FloatingButtons,
  StickyCtaBar,
  MarqueeTicker,
} from '@/components/kevats/ExtraFeatures'

export default function KevatsPage() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {/* Custom red glow cursor */}
      <CustomCursor />

      {/* Animated loading screen */}
      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Floating WhatsApp + back-to-top buttons */}
      <FloatingButtons />

      {/* Sticky mobile CTA bar */}
      <StickyCtaBar />

      {/* Main site content */}
      <main className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <MarqueeTicker />
        <AboutSection />
        <CoreDivisions />
        <ServicesGrid />
        <PricingSection />
        <WhyKevats />
        <PortfolioSection />
        <TestimonialsSection />
        <ProcessSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  )
}
