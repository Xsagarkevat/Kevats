'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const portfolioCategories = ['All', 'Websites', 'Apps', 'Branding', 'Media', 'Automation']

const projects = [
  {
    title: 'UrbanBite Food App',
    category: 'Apps',
    desc: 'Full-stack Android food delivery app with real-time tracking and payment integration.',
    tags: ['Android', 'Firebase', 'Maps API'],
    color: '#ff1a1a',
  },
  {
    title: 'LuxeWear E-Commerce',
    category: 'Websites',
    desc: 'Premium fashion brand e-commerce store with custom checkout and inventory management.',
    tags: ['Next.js', 'Shopify', 'Tailwind'],
    color: '#ff3333',
  },
  {
    title: 'NovaCorp Identity',
    category: 'Branding',
    desc: 'Complete brand identity system including logo, color palette, typography, and guidelines.',
    tags: ['Logo', 'Identity', 'Style Guide'],
    color: '#ff4d4d',
  },
  {
    title: 'PropTech Dashboard',
    category: 'Websites',
    desc: 'Real estate analytics dashboard with AI-powered property insights and lead management.',
    tags: ['React', 'Charts', 'AI'],
    color: '#ff6666',
  },
  {
    title: 'AI Sales Bot',
    category: 'Automation',
    desc: 'WhatsApp + CRM automation bot that qualifies leads and books appointments automatically.',
    tags: ['WhatsApp API', 'n8n', 'OpenAI'],
    color: '#ff8080',
  },
  {
    title: 'Fitlife Reels Campaign',
    category: 'Media',
    desc: 'Viral fitness reel series with 2M+ views and 40% follower growth in 30 days.',
    tags: ['Reels', 'Video Editing', 'Strategy'],
    color: '#ff1a1a',
  },
  {
    title: 'FinEdge SaaS Platform',
    category: 'Apps',
    desc: 'B2B SaaS platform for financial advisors with client portal and analytics engine.',
    tags: ['SaaS', 'Next.js', 'PostgreSQL'],
    color: '#ff3333',
  },
  {
    title: 'CloudRetail Marketing',
    category: 'Automation',
    desc: 'Full marketing automation with Google Ads + Meta Ads generating 8x ROAS.',
    tags: ['Google Ads', 'Meta', 'Analytics'],
    color: '#ff4d4d',
  },
  {
    title: 'ArtHaus Brand Kit',
    category: 'Branding',
    desc: 'Visual identity for an art gallery including brand book, web, and print materials.',
    tags: ['Branding', 'Print', 'Web'],
    color: '#ff6666',
  },
]

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="portfolio" className="relative pt-24 md:pt-28 pb-24 sm:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 glass-red px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Portfolio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            Our <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A showcase of the results we have delivered for businesses across industries.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-primary text-white glow-red-sm'
                  : 'glass text-muted-foreground hover:text-white hover:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="glass rounded-xl overflow-hidden group cursor-default hover:border-primary/25 transition-all duration-300"
            >
              {/* Colored top bar */}
              <div className="h-1 w-full" style={{ background: project.color }} />

              {/* Placeholder visual */}
              <div
                className="h-40 flex items-center justify-center relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.color}10 0%, transparent 100%)`,
                }}
              >
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                  }}
                />
                <span className="text-5xl font-black font-mono text-white/10 select-none tracking-widest">
                  {project.title.split(' ')[0].toUpperCase()}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-white text-base group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h4>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full font-mono"
                      style={{
                        background: `${project.color}15`,
                        color: project.color,
                        border: `1px solid ${project.color}25`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/917021590336?text=Hi, I would like to see more of your portfolio."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary border border-primary/30 hover:bg-primary/10 font-semibold text-sm px-8 py-3 rounded-sm transition-all"
          >
            View Full Portfolio
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
