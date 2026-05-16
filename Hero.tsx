'use client'

import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowRight, FaCheckCircle, FaStar } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

const trustBadges = [
  '100+ Websites Delivered',
  '5+ Years Experience',
  '95% Client Satisfaction',
]

const floatingCards = [
  {
    label: 'Project Launched 🚀',
    sub: 'Dental Clinic Website',
    delay: 0,
    pos: 'top-[15%] right-[5%] lg:right-[8%]',
  },
  {
    label: '+340% More Leads',
    sub: 'Restaurant Client',
    delay: 0.5,
    pos: 'bottom-[25%] left-[2%] lg:left-[5%]',
  },
  {
    label: '⭐ 5.0 Rating',
    sub: '80+ Happy Clients',
    delay: 1,
    pos: 'bottom-[10%] right-[5%] lg:right-[10%]',
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(228,174,50,0.15) 0%, transparent 60%)',
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: '#e4ae32', top: '10%', left: '20%' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: '#c9901a', bottom: '20%', right: '15%' }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="container-max section-padding relative z-10 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass-gold rounded-full px-4 py-2 mb-8"
            >
              <HiSparkles className="text-gold-400 text-sm" />
              <span className="text-gold-400 text-xs font-semibold tracking-wide uppercase">
                Premium Web Design Agency
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-[1.08] mb-6"
            >
              Professional{' '}
              <span className="gold-text">Websites</span>{' '}
              That{' '}
              <span className="relative">
                Grow
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
                  style={{ background: 'linear-gradient(90deg, #e4ae32, transparent)' }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>{' '}
              Your Business
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-dark-300 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl"
            >
              We create premium websites for businesses that want to look professional,
              attract customers, and increase sales — starting at just{' '}
              <span className="text-gold-400 font-semibold">$500</span>.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.a
                href="#contact"
                className="btn-primary text-base"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Your Website
                <FaArrowRight className="text-sm" />
              </motion.a>
              <motion.a
                href="https://wa.me/14587870277"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-base"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaWhatsapp className="text-lg text-green-400" />
                Chat on WhatsApp
              </motion.a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              {trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <FaCheckCircle className="text-gold-400 shrink-0" />
                  <span className="text-dark-300 text-sm">{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Mockup visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Main mockup card */}
            <motion.div
              className="relative rounded-2xl overflow-hidden shadow-premium gradient-border"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="bg-dark-900 p-4">
                {/* Browser bar */}
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="flex-1 bg-dark-800 rounded-full h-6 flex items-center px-3">
                    <span className="text-dark-400 text-xs">yourclient.com</span>
                  </div>
                </div>

                {/* Fake website preview */}
                <div className="rounded-xl overflow-hidden" style={{ background: '#111318' }}>
                  {/* Header */}
                  <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                    <div className="h-3 w-20 rounded-full bg-gold-500/40" />
                    <div className="flex gap-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="h-2 w-10 rounded-full bg-dark-700" />
                      ))}
                    </div>
                    <div className="h-7 w-20 rounded-full" style={{ background: 'linear-gradient(135deg, #e4ae32, #c9901a)' }} />
                  </div>

                  {/* Hero */}
                  <div className="p-6 text-center border-b border-white/5">
                    <div className="h-3 w-48 rounded-full bg-dark-600 mx-auto mb-3" />
                    <div className="h-6 w-64 rounded-full bg-dark-600 mx-auto mb-2" />
                    <div className="h-6 w-52 rounded-full bg-dark-600 mx-auto mb-4" />
                    <div className="h-3 w-72 rounded-full bg-dark-700 mx-auto mb-2" />
                    <div className="h-3 w-60 rounded-full bg-dark-700 mx-auto mb-6" />
                    <div className="flex justify-center gap-3">
                      <div className="h-9 w-28 rounded-full" style={{ background: 'linear-gradient(135deg, #e4ae32, #c9901a)' }} />
                      <div className="h-9 w-28 rounded-full border border-white/10" />
                    </div>
                  </div>

                  {/* Cards row */}
                  <div className="p-4 grid grid-cols-3 gap-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="bg-dark-800 rounded-lg p-3">
                        <div className="h-6 w-6 rounded-lg bg-gold-500/30 mb-2" />
                        <div className="h-2 w-14 rounded-full bg-dark-600 mb-1" />
                        <div className="h-2 w-10 rounded-full bg-dark-700" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating info cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                className={`absolute ${card.pos} glass-gold rounded-xl px-4 py-3 min-w-[160px]`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + card.delay, duration: 0.4 }}
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
                >
                  <p className="text-white font-semibold text-sm">{card.label}</p>
                  <p className="text-dark-400 text-xs mt-0.5">{card.sub}</p>
                </motion.div>
              </motion.div>
            ))}

            {/* Stars */}
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.5 + i * 0.1 }}
                >
                  <FaStar className="text-gold-400 text-base" />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
    </section>
  )
}
