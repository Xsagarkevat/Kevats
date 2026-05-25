'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Globe,
  Bot,
  TrendingUp,
  Video,
  Cpu,
  ChevronDown,
} from 'lucide-react'

const divisions = [
  {
    id: 'infra',
    icon: Globe,
    title: 'Digital Infrastructure & Branding',
    tagline: 'Build your digital foundation',
    services: [
      'Enterprise Websites',
      'E-commerce Stores',
      'Landing Pages',
      'UI/UX Design',
      'Brand Identity',
      'Dashboards',
      'SEO Optimization',
      'Hosting & Domains',
    ],
    accent: '#ff1a1a',
  },
  {
    id: 'ai',
    icon: Bot,
    title: 'AI Automation',
    tagline: 'Intelligent systems that work 24/7',
    services: [
      'AI Chatbots',
      'WhatsApp Automation',
      'CRM Automation',
      'AI Customer Support',
      'Voice Agents',
      'Workflow Automation',
      'AI Dashboards',
    ],
    accent: '#ff3333',
  },
  {
    id: 'marketing',
    icon: TrendingUp,
    title: 'Marketing & Growth',
    tagline: 'Performance-driven campaigns',
    services: [
      'Google Ads',
      'Meta Ads',
      'Lead Generation',
      'SEO Strategy',
      'Retargeting',
      'Social Media Growth',
    ],
    accent: '#ff4d4d',
  },
  {
    id: 'media',
    icon: Video,
    title: 'Media & Content',
    tagline: 'Visuals that command attention',
    services: [
      'Reels & Short Videos',
      'Video Editing',
      'Photography',
      'Commercial Shoots',
      'YouTube Management',
      'Brand Content',
    ],
    accent: '#ff6666',
  },
  {
    id: 'tech',
    icon: Cpu,
    title: 'Tech Solutions',
    tagline: 'Custom software for every need',
    services: [
      'Android Apps',
      'Windows Apps',
      'SaaS Development',
      'API Integration',
      'Cloud Solutions',
      'Database Management',
    ],
    accent: '#ff8080',
  },
]

export default function CoreDivisions() {
  const [activeCard, setActiveCard] = useState<string | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="divisions" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/4 rounded-full blur-[120px] pointer-events-none" />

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
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Core Divisions</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Five powerful divisions working in synergy to transform and scale your business.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {divisions.map((div, i) => {
            const isActive = activeCard === div.id
            return (
              <motion.div
                key={div.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={i === 4 ? 'md:col-span-2 lg:col-span-1 lg:col-start-2' : ''}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  onClick={() => setActiveCard(isActive ? null : div.id)}
                  className="glass rounded-xl overflow-hidden cursor-pointer group transition-all duration-300 hover:border-primary/30"
                  style={{
                    boxShadow: isActive
                      ? `0 0 30px ${div.accent}30, 0 0 60px ${div.accent}10`
                      : undefined,
                  }}
                >
                  {/* Card header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{
                          background: `${div.accent}15`,
                          border: `1px solid ${div.accent}30`,
                        }}
                      >
                        <div.icon className="w-6 h-6" style={{ color: div.accent }} />
                      </div>
                      <motion.div
                        animate={{ rotate: isActive ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      </motion.div>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{div.title}</h3>
                    <p className="text-sm text-muted-foreground">{div.tagline}</p>
                  </div>

                  {/* Services list */}
                  <motion.div
                    initial={false}
                    animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <div className="h-px bg-white/5 mb-4" />
                      <ul className="grid grid-cols-2 gap-2">
                        {div.services.map((svc) => (
                          <li key={svc} className="flex items-center gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ background: div.accent }}
                            />
                            <span className="text-xs text-muted-foreground">{svc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {/* Bottom bar */}
                  <div className="h-0.5 w-0 group-hover:w-full transition-all duration-500" style={{ background: div.accent }} />
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
