'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Mail, MessageCircle, Instagram, Facebook, Send, ArrowRight } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Mumbai, India',
    href: 'https://maps.google.com/?q=Mumbai,India',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'xkevats@gmail.com',
    href: 'mailto:xkevats@gmail.com',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 7021590336',
    href: 'https://wa.me/917021590336',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@Xkevats',
    href: 'https://instagram.com/Xkevats',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    value: '@Xkevats',
    href: 'https://facebook.com/Xkevats',
  },
]

export default function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Hi KEVATS!%0A%0AName: ${formState.name}%0AEmail: ${formState.email}%0AService: ${formState.service}%0AMessage: ${formState.message}`
    window.open(`https://wa.me/917021590336?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ name: '', email: '', service: '', message: '' })
  }

  const services = [
    'Website Development',
    'AI Automation',
    'Mobile App',
    'Marketing & Ads',
    'Branding',
    'Media & Content',
    'Other',
  ]

  return (
    <section id="contact" className="relative pt-24 md:pt-28 pb-32 sm:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,26,26,0.08)_0%,transparent_60%)]" />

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
            <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">Contact</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 text-balance">
            {"Let's"} <span className="gradient-text">Build</span> Together
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to transform your business? Reach out and {"let's"} start your growth journey today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Get in Touch</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Whether {"you're"} a startup, a growing business, or an enterprise — we have a solution
                tailored for you. Reach out via WhatsApp for the fastest response.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 glass rounded-xl p-4 group hover:border-primary/25 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/12 border border-primary/25 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <info.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{info.label}</p>
                    <p className="text-sm font-semibold text-white group-hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary ml-auto transition-colors" />
                </motion.a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/917021590336"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 py-4 bg-[#25D366]/15 border border-[#25D366]/30 rounded-xl text-[#25D366] font-bold hover:bg-[#25D366]/25 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp Now
            </motion.a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-xl p-5 sm:p-8 space-y-5">
              <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/8 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="john@company.com"
                    className="w-full bg-white/5 border border-white/8 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Service Needed</label>
                <select
                  value={formState.service}
                  onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                  className="w-full bg-white/5 border border-white/8 rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-all appearance-none"
                >
                  <option value="" className="bg-[#0d0d0d]">Select a service...</option>
                  {services.map((s) => (
                    <option key={s} value={s} className="bg-[#0d0d0d]">{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-1.5 block">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  className="w-full bg-white/5 border border-white/8 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-white font-bold rounded-sm glow-red-sm hover:bg-primary/90 transition-all duration-200"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
