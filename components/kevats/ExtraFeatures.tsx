'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, ArrowUp } from 'lucide-react'

// Custom cursor with red glow
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return

    const cursor = cursorRef.current
    const dot = dotRef.current
    if (!cursor || !dot) return

    let mouseX = 0
    let mouseY = 0
    let currentX = 0
    let currentY = 0
    let animId: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) setVisible(true)

      dot.style.left = `${e.clientX - 3}px`
      dot.style.top = `${e.clientY - 3}px`
    }

    const animate = () => {
      currentX += (mouseX - currentX) * 0.12
      currentY += (mouseY - currentY) * 0.12
      cursor.style.left = `${currentX - 10}px`
      cursor.style.top = `${currentY - 10}px`
      animId = requestAnimationFrame(animate)
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(animId)
    }
  }, [visible])

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor hidden lg:block"
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        ref={dotRef}
        className="cursor-dot hidden lg:block"
        style={{ opacity: visible ? 1 : 0 }}
      />
    </>
  )
}

// Loading screen
export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(onDone, 300)
          return 100
        }
        return p + Math.random() * 12 + 3
      })
    }, 60)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,26,26,0.1)_0%,transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 flex flex-col items-center gap-8"
      >
        {/* Logo */}
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-6xl font-black tracking-widest text-white"
          >
            KEVATS
          </motion.div>
          <div className="h-0.5 w-full bg-primary mt-1 glow-red-sm rounded-full" />
        </div>

        <p className="text-xs font-mono text-muted-foreground tracking-[0.3em] uppercase">
          Build. Automate. Scale.
        </p>

        {/* Progress bar */}
        <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            className="h-full bg-primary rounded-full glow-red-sm"
          />
        </div>

        <p className="text-xs font-mono text-muted-foreground">
          {Math.min(Math.floor(progress), 100)}%
        </p>
      </motion.div>
    </motion.div>
  )
}

// Floating WhatsApp button + Back to top
export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/917021590336?text=Hi KEVATS, I am interested in your services!"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-[88px] md:bottom-8 right-4 md:right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center bg-[#25D366] shadow-lg shadow-[#25D366]/30"
        style={{ boxShadow: '0 0 20px rgba(37,211,102,0.3), 0 4px 20px rgba(0,0,0,0.4)' }}
      >
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full bg-[#25D366] pulse-ring" />
        <MessageCircle className="w-6 h-6 text-white relative z-10 fill-white" />
      </motion.a>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-[162px] md:bottom-28 right-4 md:right-6 z-50 w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}

// Sticky bottom CTA bar
export function StickyCtaBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="bg-black/80 backdrop-blur-xl border-t border-white/5 px-4 py-3 flex items-center gap-3">
            <div className="flex-1">
              <p className="text-xs font-bold text-white">Ready to scale?</p>
              <p className="text-xs text-muted-foreground">Talk to KEVATS today</p>
            </div>
            <a
              href="https://wa.me/917021590336"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-primary text-white font-bold text-xs rounded-sm glow-red-sm whitespace-nowrap"
            >
              Get Started
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Marquee ticker
export function MarqueeTicker() {
  const items = [
    'AI Automation',
    'Web Development',
    'Brand Identity',
    'Mobile Apps',
    'Google Ads',
    'WhatsApp Bots',
    'SEO Growth',
    'SaaS Platforms',
    'Content Creation',
    'CRM Workflows',
  ]

  return (
    <div className="relative py-4 overflow-hidden bg-primary/5 border-y border-primary/10">
      <div className="flex overflow-hidden">
        <div className="marquee-track flex items-center gap-12 whitespace-nowrap">
          {[...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-xs font-mono tracking-widest text-muted-foreground uppercase">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
