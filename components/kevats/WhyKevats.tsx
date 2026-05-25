'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bot, Layers, DollarSign, Smartphone, Headphones, Rocket } from 'lucide-react'

const reasons = [
  {
    icon: Bot,
    title: 'AI Powered',
    desc: 'We integrate cutting-edge AI into every solution — automations, chatbots, and intelligent workflows that run 24/7.',
  },
  {
    icon: Layers,
    title: 'One Stop Solution',
    desc: 'From web design to AI automation to marketing — everything under one roof. No need to juggle multiple agencies.',
  },
  {
    icon: DollarSign,
    title: 'Affordable',
    desc: 'Enterprise-quality results at startup-friendly prices. We believe powerful digital transformation should be accessible to all.',
  },
  {
    icon: Smartphone,
    title: 'Fully Responsive',
    desc: 'Every product we build is mobile-first and tested across all devices — from foldables to ultra-wide monitors.',
  },
  {
    icon: Headphones,
    title: 'Fast Support',
    desc: 'Direct WhatsApp support with quick response times. Your growth never waits in a support queue.',
  },
  {
    icon: Rocket,
    title: 'Future Ready',
    desc: 'We build with tomorrow in mind — scalable tech stacks, modern frameworks, and future-proof architectures.',
  },
]

export default function WhyKevats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="why" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute top-0 right-0 w-[700px] h-[500px] bg-primary/4 rounded-full blur-[120px] pointer-events-none" />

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
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Why KEVATS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            Why Choose <span className="gradient-text">Us?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We are not just another agency. We are your long-term growth partner.
          </p>
        </motion.div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass rounded-xl p-7 group hover:border-primary/25 transition-all duration-300 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/12 border border-primary/25 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <reason.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors duration-200">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Banner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-16 glass-red rounded-2xl p-6 sm:p-10 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
            Ready to Transform Your Business?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Join 50+ businesses that trust KEVATS for their digital growth journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://wa.me/917021590336"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-bold rounded-sm glow-red-sm hover:bg-primary/90 transition-all text-center"
            >
              Start Today
            </motion.a>
            <motion.a
              href="mailto:xkevats@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-3 glass border border-white/10 hover:border-primary/30 text-white font-semibold rounded-sm transition-all text-center"
            >
              Send an Email
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
