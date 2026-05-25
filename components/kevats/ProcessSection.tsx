'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Map, Paintbrush, Code2, Bot, Rocket, TrendingUp } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Discovery',
    desc: 'We deep-dive into your business, goals, competitors, and audience to build a clear picture of what success looks like for you.',
  },
  {
    step: '02',
    icon: Map,
    title: 'Strategy',
    desc: 'We craft a tailored roadmap — technology stack, design system, automation flows, and marketing strategy aligned to your KPIs.',
  },
  {
    step: '03',
    icon: Paintbrush,
    title: 'Design',
    desc: 'Our designers create pixel-perfect mockups, prototypes, and brand visuals that reflect your identity and captivate your audience.',
  },
  {
    step: '04',
    icon: Code2,
    title: 'Build',
    desc: 'Engineers bring designs to life with clean, scalable code. Every product is tested across devices and performance-optimized.',
  },
  {
    step: '05',
    icon: Bot,
    title: 'Automation',
    desc: 'We integrate AI systems, chatbots, CRM flows, and workflow automations that save time and multiply output.',
  },
  {
    step: '06',
    icon: Rocket,
    title: 'Launch',
    desc: 'We deploy to production with zero downtime, configure domains and hosting, and ensure everything is live and performing.',
  },
  {
    step: '07',
    icon: TrendingUp,
    title: 'Scale',
    desc: 'Post-launch, we run growth campaigns, analyze data, optimize funnels, and continuously improve to compound your results.',
  },
]

export default function ProcessSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="process" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,26,26,0.07)_0%,transparent_60%)]" />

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
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Our Process</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            How We <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A proven 7-step process that takes you from idea to scalable business system.
          </p>
        </motion.div>

        {/* Steps — desktop: horizontal zigzag, mobile: vertical */}
        <div className="relative">
          {/* Vertical connector line (mobile) */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent md:hidden" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative"
              >
                {/* Connector line between steps (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden xl:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-primary/30 to-transparent z-0" />
                )}

                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass rounded-xl p-5 text-center md:text-left group hover:border-primary/30 transition-all duration-300 relative z-10 h-full"
                >
                  {/* Step number */}
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-colors duration-300">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-mono text-xs text-primary/50 font-bold">{step.step}</span>
                  </div>
                  <h3 className="font-bold text-white text-sm mb-2 group-hover:text-primary transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
