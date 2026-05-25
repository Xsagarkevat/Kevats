'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search } from 'lucide-react'

const categories = ['All', 'Web', 'AI', 'Marketing', 'Media', 'Tech', 'Training', 'Business']

const services = [
  // Web
  { name: 'Business Website', category: 'Web', desc: 'Custom multi-page websites for enterprises.' },
  { name: 'E-Commerce Store', category: 'Web', desc: 'Full-featured online stores with payments.' },
  { name: 'Landing Page', category: 'Web', desc: 'High-converting single-page designs.' },
  { name: 'UI/UX Design', category: 'Web', desc: 'Wireframes, prototypes, and final designs.' },
  { name: 'Portfolio Website', category: 'Web', desc: 'Stunning portfolio sites for creators.' },
  { name: 'Admin Dashboard', category: 'Web', desc: 'Custom data dashboards and panels.' },
  { name: 'SEO Services', category: 'Web', desc: 'On-page & off-page search optimization.' },
  { name: 'Web Hosting', category: 'Web', desc: 'Managed hosting with SSL and CDN.' },

  // AI
  { name: 'AI Chatbot', category: 'AI', desc: 'GPT-powered chatbots for your business.' },
  { name: 'WhatsApp Bot', category: 'AI', desc: 'Automated WhatsApp messaging workflows.' },
  { name: 'CRM Automation', category: 'AI', desc: 'Smart CRM workflows and lead nurturing.' },
  { name: 'Voice Agent', category: 'AI', desc: 'AI voice bots for calls and support.' },
  { name: 'AI Customer Support', category: 'AI', desc: '24/7 automated customer service.' },
  { name: 'Workflow Automation', category: 'AI', desc: 'n8n / Make / Zapier powered flows.' },
  { name: 'AI Analytics', category: 'AI', desc: 'Data-driven insights with AI dashboards.' },

  // Marketing
  { name: 'Google Ads', category: 'Marketing', desc: 'Search, display & shopping campaigns.' },
  { name: 'Meta Ads', category: 'Marketing', desc: 'Facebook & Instagram paid advertising.' },
  { name: 'Lead Generation', category: 'Marketing', desc: 'Targeted campaigns to acquire leads.' },
  { name: 'SEO Strategy', category: 'Marketing', desc: 'Long-term organic traffic growth.' },
  { name: 'Retargeting', category: 'Marketing', desc: 'Re-engage warm audiences effectively.' },
  { name: 'Social Media Growth', category: 'Marketing', desc: 'Organic growth strategy & content.' },

  // Media
  { name: 'Reels Production', category: 'Media', desc: 'Viral short-form video content.' },
  { name: 'Video Editing', category: 'Media', desc: 'Professional post-production editing.' },
  { name: 'Photography', category: 'Media', desc: 'Product and corporate photography.' },
  { name: 'Commercial Shoots', category: 'Media', desc: 'Full production commercial videos.' },
  { name: 'YouTube Management', category: 'Media', desc: 'Channel strategy and content editing.' },
  { name: 'Brand Content', category: 'Media', desc: 'Consistent visual brand storytelling.' },

  // Tech
  { name: 'Android App', category: 'Tech', desc: 'Native Android mobile applications.' },
  { name: 'Windows App', category: 'Tech', desc: 'Desktop software for Windows.' },
  { name: 'SaaS Development', category: 'Tech', desc: 'Multi-tenant SaaS platforms.' },
  { name: 'API Development', category: 'Tech', desc: 'RESTful and GraphQL API building.' },
  { name: 'Cloud Solutions', category: 'Tech', desc: 'AWS, GCP, and Azure deployments.' },
  { name: 'Database Design', category: 'Tech', desc: 'SQL/NoSQL database architecture.' },

  // Training
  { name: 'AI Tools Training', category: 'Training', desc: 'Learn to use ChatGPT, Midjourney & more.' },
  { name: 'Digital Marketing Course', category: 'Training', desc: 'Ads, SEO, and social media mastery.' },
  { name: 'Web Dev Mentorship', category: 'Training', desc: '1-on-1 web development coaching.' },

  // Business
  { name: 'Business Consulting', category: 'Business', desc: 'Strategic growth advisory sessions.' },
  { name: 'Brand Strategy', category: 'Business', desc: 'Full brand positioning and identity.' },
  { name: 'Startup Package', category: 'Business', desc: 'All-in-one launch kit for startups.' },
  { name: 'Competitor Analysis', category: 'Business', desc: 'Deep market and competitor research.' },
]

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const filtered = services.filter((s) => {
    const matchCat = activeCategory === 'All' || s.category === activeCategory
    const matchSearch =
      search === '' ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.desc.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <section id="services" className="relative pt-24 md:pt-28 pb-24 sm:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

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
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Services Mega Grid</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            All <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Browse our complete catalog of {services.length}+ services across 7 categories.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative max-w-xl mx-auto mb-8"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full glass rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 border border-white/5 transition-all"
          />
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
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
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filtered.map((svc, i) => (
            <motion.div
              key={svc.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.03, duration: 0.4 }}
              whileHover={{ y: -3 }}
              className="glass rounded-xl p-5 group hover:border-primary/25 transition-all duration-300 cursor-default"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  {svc.category}
                </span>
              </div>
              <h4 className="font-bold text-white text-sm mb-1.5 group-hover:text-primary transition-colors duration-200">
                {svc.name}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            No services found. Try a different search or category.
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/917021590336"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold rounded-sm glow-red-sm hover:bg-primary/90 transition-all"
          >
            Request a Custom Quote
          </a>
        </motion.div>
      </div>
    </section>
  )
}
