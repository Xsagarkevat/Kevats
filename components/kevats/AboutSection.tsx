'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Eye, Target, Rocket, ChevronRight } from 'lucide-react'

const timelineSteps = [
  {
    step: 'Build',
    icon: Rocket,
    desc: 'We architect digital infrastructure — websites, apps, branding, and systems.',
    color: '#ff1a1a',
  },
  {
    step: 'Automate',
    icon: Target,
    desc: 'We implement AI systems, chatbots, workflows, and CRM automations.',
    color: '#ff4444',
  },
  {
    step: 'Scale',
    icon: Eye,
    desc: 'We grow your reach with marketing, ads, SEO, and performance strategies.',
    color: '#ff6666',
  },
]

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative pt-24 md:pt-28 pb-24 sm:pb-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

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
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Who We Are</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 text-balance">
            About <span className="gradient-text">KEVATS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            KEVATS helps businesses, startups, creators, and enterprises accelerate growth
            through AI automation, digital infrastructure, branding, content production,
            and performance-driven systems.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="flex flex-col md:flex-row items-stretch gap-4 mb-20 max-w-4xl mx-auto">
          {timelineSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className="flex-1"
            >
              <div className="relative group">
                <div className="glass rounded-xl p-6 h-full hover:border-primary/30 transition-all duration-300 group-hover:glow-red-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}
                    >
                      <step.icon className="w-5 h-5" style={{ color: step.color }} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-primary">0{i + 1}</span>
                      <span className="font-black text-xl text-white">{step.step}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
                {i < timelineSteps.length - 1 && (
                  <div className="hidden md:flex absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                    <ChevronRight className="w-5 h-5 text-primary" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            {
              title: 'Our Mission',
              icon: Target,
              content:
                'To democratize world-class digital transformation for every business — making AI automation, premium branding, and growth systems accessible, affordable, and impactful for startups to enterprises.',
            },
            {
              title: 'Our Vision',
              icon: Eye,
              content:
                'To become the most trusted AI-first growth partner in India and beyond — powering thousands of businesses with intelligent systems, creative excellence, and data-driven strategies.',
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
            >
              <div className="glass-red rounded-xl p-8 h-full group hover:glow-red-sm transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <card.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{card.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{card.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
