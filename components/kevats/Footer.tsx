'use client'

import { motion } from 'framer-motion'
import { Instagram, Facebook, Mail, MessageCircle, Zap, ArrowUp } from 'lucide-react'

const footerLinks = {
  Services: ['Website Development', 'AI Automation', 'Mobile Apps', 'Marketing & Ads', 'Branding', 'Media & Content'],
  Company: ['About KEVATS', 'Portfolio', 'Process', 'Pricing', 'Contact', 'Book Consultation'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Refund Policy'],
}

const socials = [
  { icon: Instagram, href: 'https://instagram.com/Xkevats', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com/Xkevats', label: 'Facebook' },
  { icon: Mail, href: 'mailto:xkevats@gmail.com', label: 'Email' },
  { icon: MessageCircle, href: 'https://wa.me/917021590336', label: 'WhatsApp' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-[#030303]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white fill-white" />
                </div>
                <div className="absolute inset-0 bg-primary/40 rounded-sm blur-md" />
              </div>
              <span className="text-2xl font-black tracking-widest text-white">KEVATS</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              AI-Powered Digital Transformation & Growth Partner. Build. Automate. Scale.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-white tracking-wider mb-5">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} KEVATS. All rights reserved. Built with precision in Mumbai, India.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">
              <span className="text-primary">kevats.com</span>
            </span>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Back to top"
              className="w-8 h-8 glass rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
