'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Bot, Zap, TrendingUp, Globe, Palette, Cpu } from 'lucide-react'

const PARTICLES_COUNT = 80

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const particles: {
      x: number; y: number; vx: number; vy: number; size: number; alpha: number; pulse: number
    }[] = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < PARTICLES_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.6 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.pulse += 0.02
        const alpha = p.alpha * (0.7 + 0.3 * Math.sin(p.pulse))

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,26,26,${alpha})`
        ctx.fill()

        // Glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,26,26,${alpha * 0.1})`
        ctx.fill()
      })

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(255,26,26,${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

// Only side chips — Branding and Technology moved to below-stats area, rendered separately
const sideFloatingCards = [
  { icon: Bot, label: 'AI', delay: 0, x: '-12%', y: '20%' },
  { icon: Zap, label: 'Automation', delay: 0.1, x: '88%', y: '15%' },
  { icon: TrendingUp, label: 'Growth', delay: 0.2, x: '-8%', y: '65%' },
  { icon: Globe, label: 'Media', delay: 0.3, x: '90%', y: '60%' },
]

const stats = [
  { value: '150+', label: 'Services' },
  { value: 'AI', label: 'Powered' },
  { value: '3x', label: 'Business Growth' },
  { value: '5+', label: 'Tech Stacks' },
]

function TypewriterText({ texts }: { texts: string[] }) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = texts[currentIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setCurrentIdx((prev) => (prev + 1) % texts.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, currentIdx, texts])

  return (
    <span className="gradient-text text-glow-red">
      {displayed}
      <span className="animate-blink text-primary">|</span>
    </span>
  )
}

export default function HeroSection() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 md:pt-32"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,26,26,0.12)_0%,transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(255,26,26,0.06)_0%,transparent_60%)]" />

      {/* Particle canvas */}
      <div className="absolute inset-0">
        <ParticleCanvas />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Side floating chips — hidden on mobile/tablet, only shown on lg+ */}
      {sideFloatingCards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 + card.delay, duration: 0.5 }}
          style={{ position: 'absolute', left: card.x, top: card.y }}
          className="hidden lg:flex"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-red rounded-xl px-4 py-3 flex items-center gap-2 cursor-default select-none"
          >
            <card.icon className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-white/90 font-mono tracking-wider">
              {card.label}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        {/* Brand name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
          className="mb-6"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-[0.1em] text-white leading-none">
            KEVATS
          </h1>
          <div className="h-1 w-24 bg-primary mx-auto mt-2 glow-red-sm rounded-full" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-white/90 mb-3 text-balance leading-tight"
        >
          <TypewriterText
            texts={[
              'AI-Powered Digital Transformation',
              'Automation & Business Growth',
              'Build. Automate. Scale.',
            ]}
          />
        </motion.h2>

        {/* Sub heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Helping businesses scale using AI, automation, branding, technology, and
          growth solutions — from startups to enterprises.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full max-w-md sm:max-w-none mx-auto px-4 sm:px-0"
        >
          <motion.a
            href="https://wa.me/917021590336"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold text-sm tracking-wider rounded-sm glow-red transition-all duration-300 hover:bg-primary/90 w-full sm:w-auto justify-center"
          >
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.button
            onClick={() => handleNavClick('#contact')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 glass border border-white/10 hover:border-primary/40 text-white font-semibold text-sm tracking-wider rounded-sm transition-all duration-300 w-full sm:w-auto"
          >
            Book Consultation
          </motion.button>
          <motion.button
            onClick={() => handleNavClick('#services')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 text-primary border border-primary/30 hover:bg-primary/10 font-semibold text-sm tracking-wider rounded-sm transition-all duration-300 w-full sm:w-auto"
          >
            View Services
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.08 }}
              className="glass rounded-lg p-4 text-center group hover:border-primary/30 hover:glow-red-sm transition-all duration-300"
            >
              <div className="text-2xl font-black text-primary font-mono mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground tracking-wider uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Branding + Technology chips — below stats, desktop only, no overlap */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="hidden lg:flex items-center justify-between max-w-3xl mx-auto mt-8 px-2"
        >
          <div className="glass-red rounded-xl px-4 py-3 flex items-center gap-2 cursor-default select-none">
            <Palette className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-white/90 font-mono tracking-wider">Branding</span>
          </div>
          <div className="glass-red rounded-xl px-4 py-3 flex items-center gap-2 cursor-default select-none">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-white/90 font-mono tracking-wider">Technology</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-2.5 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  )
}
