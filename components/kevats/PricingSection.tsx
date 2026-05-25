'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, Zap, Smartphone, Building2, ArrowRight } from 'lucide-react'

const plans = [
  {
    id: 'starter',
    name: 'STARTER',
    icon: Zap,
    price: '₹10,000',
    period: 'starting',
    tagline: 'Perfect for small businesses & startups',
    badge: null,
    features: [
      'Custom Website Design',
      'Mobile Responsive',
      'Free Domain (1 Year)',
      'Web Hosting Included',
      'SSL Certificate',
      'Basic SEO Setup',
      'Contact Form',
      '30 Days Support',
    ],
    cta: 'Get Started',
    href: 'https://wa.me/917021590336?text=Hi, I am interested in the Starter package.',
  },
  {
    id: 'pro',
    name: 'PRO',
    icon: Smartphone,
    price: '₹15,000',
    period: 'starting',
    tagline: 'For growing businesses needing apps',
    badge: 'Popular',
    features: [
      'Custom Android App',
      'Windows Desktop App',
      'Admin Dashboard',
      'API Integration',
      'Push Notifications',
      'Database Setup',
      'App Store Submission',
      '60 Days Support',
    ],
    cta: 'Get Started',
    href: 'https://wa.me/917021590336?text=Hi, I am interested in the Pro package.',
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    icon: Building2,
    price: 'Custom',
    period: 'quote',
    tagline: 'Full-scale transformation for enterprises',
    badge: 'Best Value',
    features: [
      'Full AI Automation Suite',
      'Custom SaaS Development',
      'Dedicated Account Manager',
      'Unlimited Revisions',
      'Priority 24/7 Support',
      'Marketing Campaigns',
      'Team Training',
      'Lifetime Maintenance',
    ],
    cta: 'Contact Now',
    href: 'https://wa.me/917021590336?text=Hi, I need an Enterprise quote.',
  },
]

export default function PricingSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" className="relative pt-24 md:pt-28 pb-24 sm:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,26,26,0.06)_0%,transparent_70%)]" />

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
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            No hidden fees. No surprises. Choose the plan that fits your business.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => {
            const isPro = plan.id === 'pro'
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className={`relative rounded-xl overflow-hidden ${
                  isPro ? 'border border-primary/50 glow-red' : 'glass'
                }`}
                style={
                  isPro
                    ? { background: 'linear-gradient(135deg, rgba(255,26,26,0.08) 0%, rgba(0,0,0,0.8) 100%)' }
                    : {}
                }
              >
                {plan.badge && (
                  <div className="absolute top-4 right-4">
                    <span className="text-xs font-bold bg-primary text-white px-3 py-1 rounded-full">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Icon + name */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center">
                      <plan.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-mono text-sm font-bold tracking-[0.15em] text-white/70">
                      {plan.name}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mb-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-white">{plan.price}</span>
                      {plan.period === 'starting' && (
                        <span className="text-sm text-muted-foreground">/ onwards</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{plan.tagline}</p>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-white/6 my-6" />

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.a
                    href={plan.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-sm font-bold text-sm tracking-wider transition-all duration-200 ${
                      isPro
                        ? 'bg-primary text-white glow-red-sm hover:bg-primary/90'
                        : 'glass border border-white/10 text-white hover:border-primary/30'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-muted-foreground text-sm mt-8"
        >
          All prices are in INR and exclusive of GST.{' '}
          <a
            href="https://wa.me/917021590336"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Contact us
          </a>{' '}
          for a custom quote tailored to your needs.
        </motion.p>
      </div>
    </section>
  )
}
