'use client'

import { motion } from 'framer-motion'
import { FaWhatsapp, FaInstagram, FaArrowUp, FaHeart } from 'react-icons/fa'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

const services = [
  'Business Websites',
  'Landing Pages',
  'Website Redesign',
  'Mobile Optimization',
  'SEO Optimization',
  'Maintenance & Support',
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const handleNav = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-dark-950 border-t border-white/5 pt-20 pb-8 overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #e4ae32, #c9901a)' }}
      />

      <div className="container-max section-padding relative z-10">
        {/* Main grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #e4ae32, #c9901a)' }}
              >
                <span className="text-dark-950 font-bold text-lg font-display">W</span>
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg">WebCraft</span>
                <span className="text-dark-500 text-xs block -mt-1">Studio</span>
              </div>
            </div>

            <p className="text-dark-400 text-sm leading-relaxed max-w-sm mb-6">
              We build premium websites for businesses that want to look professional, attract customers, and grow their sales. Starting at $500.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              <motion.a
                href="https://wa.me/14587870277"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/20 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </motion.a>
              <motion.a
                href="https://instagram.com/youragency" // ← Replace
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 hover:bg-pink-500/20 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Instagram"
              >
                <FaInstagram />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-5 tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(l => (
                <li key={l.href}>
                  <button
                    onClick={() => handleNav(l.href)}
                    className="text-dark-400 text-sm hover:text-gold-400 transition-colors hover-underline"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-5 tracking-wide">Services</h4>
            <ul className="space-y-3">
              {services.map(s => (
                <li key={s}>
                  <span className="text-dark-400 text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact row */}
        <div className="glass-gold rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <div>
            <p className="font-semibold text-white">Ready to start your project?</p>
            <p className="text-dark-400 text-sm">Message us now — we respond fast.</p>
          </div>
          <motion.a
            href="https://wa.me/14587870277"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaWhatsapp />
            +1 (458) 787-0277
          </motion.a>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-dark-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} WebCraft Studio. All rights reserved.
            Made with <FaHeart className="inline text-gold-400 mx-0.5 text-xs" /> for great businesses.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            className="flex items-center gap-2 text-dark-500 text-xs hover:text-gold-400 transition-colors group"
            whileHover={{ y: -2 }}
          >
            Back to top
            <div className="w-6 h-6 rounded-full glass flex items-center justify-center group-hover:bg-gold-400/10 transition-colors">
              <FaArrowUp className="text-[10px]" />
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
