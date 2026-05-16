'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaInstagram, FaExternalLinkAlt } from 'react-icons/fa'

// Placeholder grid items — replace with real Instagram embed later
const placeholders = [
  { emoji: '🖥️', label: 'Web Design' },
  { emoji: '📱', label: 'Mobile First' },
  { emoji: '🎨', label: 'Branding' },
  { emoji: '🚀', label: 'Launch Day' },
  { emoji: '💼', label: 'Client Win' },
  { emoji: '⭐', label: '5 Star Review' },
]

export default function Instagram() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/30 to-dark-950" />

      <div className="container-max section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <FaInstagram className="text-3xl text-gold-400" />
          </div>
          <h2 className="section-title mb-4">
            Follow Our <span className="gold-text">Journey</span>
          </h2>
          {/* 👇 REPLACE with your actual Instagram handle */}
          <p className="text-dark-400 text-lg mb-2">
            Behind-the-scenes, client wins, and web design inspiration.
          </p>
          <a
            href="https://instagram.com/youragency"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gold-400 font-semibold hover:text-gold-300 transition-colors"
          >
            @youragency {/* ← Replace with your handle */}
            <FaExternalLinkAlt className="text-xs" />
          </a>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-10">
          {placeholders.map((item, i) => (
            <motion.a
              key={i}
              href="https://instagram.com/youragency" // ← Replace with your handle
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group aspect-square glass rounded-2xl flex flex-col items-center justify-center gap-2 gradient-border overflow-hidden relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-4xl">{item.emoji}</span>
              <span className="text-dark-400 text-xs font-medium group-hover:text-white transition-colors">
                {item.label}
              </span>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-dark-950/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FaInstagram className="text-white text-2xl" />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <a
            href="https://instagram.com/youragency" // ← Replace with your handle
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <FaInstagram className="text-lg" />
            Follow on Instagram
          </a>
          <p className="text-dark-600 text-xs mt-4">
            {/* ← Instruction for you: replace @youragency with your real Instagram handle above */}
            Replace @youragency with your handle in components/Instagram.tsx
          </p>
        </motion.div>
      </div>
    </section>
  )
}
