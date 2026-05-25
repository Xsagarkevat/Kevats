'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Body scroll lock while menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    setTimeout(() => {
      const el = document.querySelector(href) as HTMLElement | null
      if (!el) return
      const isMobile = window.innerWidth < 768
      const isTablet = window.innerWidth < 1024
      const offset = isMobile ? 120 : isTablet ? 100 : 80
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }, 50)
  }

  return (
    <>
      {/* ─── Main navbar — hidden on mobile when menu is open ─── */}
      <motion.nav
        initial={false}
        animate={{ opacity: menuOpen ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        aria-hidden={menuOpen}
        className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-500 ${
          menuOpen ? 'pointer-events-none' : ''
        } ${
          scrolled ? 'shadow-lg shadow-black/50' : 'bg-transparent'
        }`}
        style={scrolled ? {
          background: 'rgba(0,0,0,0.15)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,0,0,0.08)',
        } : undefined}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Desktop row: logo | links | cta */}
          <div className="hidden md:flex items-center justify-between h-20">
            <motion.a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
              className="flex items-center gap-2 group flex-shrink-0"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white fill-white" />
                </div>
                <div className="absolute inset-0 bg-primary/40 rounded-sm blur-md group-hover:blur-xl transition-all duration-300" />
              </div>
              <span className="text-xl font-bold tracking-widest text-foreground font-sans">
                KEVATS
              </span>
            </motion.a>

            {/* Center links (lg+) */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
                  whileHover={{ y: -1 }}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </div>

            {/* Tablet badge (md–lg) */}
            <div className="lg:hidden flex items-center gap-2 glass-red px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono text-primary tracking-widest uppercase">AI-Powered Agency</span>
            </div>

            <div className="flex items-center gap-3">
              <motion.a
                href="https://wa.me/917021590336"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 text-sm font-semibold bg-primary text-white rounded-sm hover:bg-primary/90 transition-all duration-200 glow-red-sm whitespace-nowrap"
              >
                Get Started
              </motion.a>
            </div>
          </div>

          {/* Mobile rows (only visible when menu is closed) */}
          <div className="md:hidden flex flex-col">
            <div className="flex items-center justify-between h-16">
              <motion.a
                href="#hero"
                onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
                className="flex items-center gap-2 group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative">
                  <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-white fill-white" />
                  </div>
                  <div className="absolute inset-0 bg-primary/40 rounded-sm blur-md" />
                </div>
                <span className="text-lg font-bold tracking-widest text-foreground font-sans">
                  KEVATS
                </span>
              </motion.a>
              <button
                onClick={() => setMenuOpen(true)}
                className="p-2 text-foreground"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
            {/* Badge row */}
            <div className="flex justify-center pb-2">
              <div className="inline-flex items-center gap-2 glass-red px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-mono text-primary tracking-widest uppercase">AI-Powered Agency</span>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ─── Mobile full-screen overlay — z-[9998], above everything ─── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="md:hidden fixed inset-0 w-screen h-screen flex flex-col"
            style={{
              zIndex: 9998,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}
          >
            {/* Menu header — 72px, sticky inside overlay, z-[9999] */}
            <div
              className="flex items-center justify-between px-5 flex-shrink-0"
              style={{
                height: 72,
                position: 'sticky',
                top: 0,
                zIndex: 9999,
                background: 'rgba(0,0,0,0.15)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(255,0,0,0.08)',
              }}
            >
              {/* Logo — left */}
              <button
                onClick={() => { setMenuOpen(false); handleNavClick('#hero') }}
                className="flex items-center gap-2"
                aria-label="Go to top"
              >
                <div className="relative">
                  <div className="w-7 h-7 bg-primary rounded-sm flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-white fill-white" />
                  </div>
                  <div className="absolute inset-0 bg-primary/40 rounded-sm blur-md" />
                </div>
                <span className="text-lg font-bold tracking-widest text-white font-sans">
                  KEVATS
                </span>
              </button>

              {/* Close button — right */}
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-white/70 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex flex-col items-center justify-center flex-1 gap-7 px-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.22 }}
                  className="text-3xl font-bold text-white/90 hover:text-primary transition-colors tracking-wide"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="https://wa.me/917021590336"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4 px-8 py-3 bg-primary text-white font-bold rounded-sm glow-red-sm hover:bg-primary/90 transition-all"
              >
                Get Started
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
