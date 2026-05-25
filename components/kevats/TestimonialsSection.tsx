'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Founder, TechStartup Mumbai',
    content:
      'KEVATS transformed our entire digital presence in just 3 weeks. The AI chatbot they built reduced our support tickets by 70%. Absolutely game-changing for our startup.',
    rating: 5,
    initials: 'RS',
  },
  {
    name: 'Priya Mehta',
    role: 'CEO, LuxeRetail',
    content:
      'Our e-commerce store built by KEVATS went from zero to ₹2L/month in sales within 60 days. Their SEO and ads team is phenomenal. Best investment we made.',
    rating: 5,
    initials: 'PM',
  },
  {
    name: 'Karan Joshi',
    role: 'Content Creator, 500K+ Instagram',
    content:
      'As a creator, my reels production quality skyrocketed after partnering with KEVATS. My follower count doubled in 45 days. They truly understand creator branding.',
    rating: 5,
    initials: 'KJ',
  },
  {
    name: 'Sneha Kapoor',
    role: 'Director, GlobalTrade Exports',
    content:
      'The CRM automation KEVATS implemented saved us 15+ hours per week. Lead follow-ups are now fully automated. We close deals 3x faster than before.',
    rating: 5,
    initials: 'SK',
  },
  {
    name: 'Amit Bose',
    role: 'Co-Founder, HealthTech App',
    content:
      'Our Android app was delivered on time and on budget. The code quality is excellent, the UI is beautiful, and their post-launch support has been outstanding.',
    rating: 5,
    initials: 'AB',
  },
  {
    name: 'Nisha Rathi',
    role: 'Brand Manager, FashionForward',
    content:
      'KEVATS gave us a brand identity that truly represents who we are. The logo, website, and content strategy all work cohesively. Our brand awareness increased by 200%.',
    rating: 5,
    initials: 'NR',
  },
]

function TestimonialCard({ t, i }: { t: typeof testimonials[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08, duration: 0.6 }}
      whileHover={{ y: -4 }}
      className="glass rounded-xl p-7 flex flex-col gap-4 hover:border-primary/20 transition-all duration-300 group"
    >
      {/* Quote icon */}
      <Quote className="w-8 h-8 text-primary/30" />

      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: t.rating }).map((_, j) => (
          <Star key={j} className="w-4 h-4 text-primary fill-primary" />
        ))}
      </div>

      {/* Content */}
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">&ldquo;{t.content}&rdquo;</p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-white/5">
        <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-bold text-primary font-mono">{t.initials}</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-muted-foreground">{t.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/4 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-red px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            Client <span className="gradient-text">Success</span> Stories
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real results from real businesses. Here is what our clients say about KEVATS.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} i={i} />
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            { value: '50+', label: 'Happy Clients' },
            { value: '100%', label: 'Satisfaction' },
            { value: '4.9★', label: 'Avg. Rating' },
            { value: '3x', label: 'Avg. ROI' },
          ].map((stat) => (
            <div key={stat.label} className="glass-red rounded-xl p-5 text-center">
              <div className="text-2xl font-black text-primary font-mono mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground tracking-wider uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
