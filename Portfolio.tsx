'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FaExternalLinkAlt } from 'react-icons/fa'

const categories = ['All', 'Restaurant', 'Real Estate', 'Dental', 'Agency', 'Local Business']

const projects = [
  {
    title: 'Ember & Oak Kitchen',
    category: 'Restaurant',
    desc: 'Premium restaurant website with menu, reservations, and photo gallery.',
    tags: ['Web Design', 'SEO', 'Mobile'],
    color: '#e4ae32',
    emoji: '🍽️',
  },
  {
    title: 'Premier Realty Group',
    category: 'Real Estate',
    desc: 'Luxury real estate site with property listings and agent profiles.',
    tags: ['Web Design', 'Lead Gen', 'CMS'],
    color: '#c9901a',
    emoji: '🏡',
  },
  {
    title: 'Bright Smile Dental',
    category: 'Dental',
    desc: 'Modern dental clinic website with appointment booking integration.',
    tags: ['Web Design', 'Booking', 'SEO'],
    color: '#a97014',
    emoji: '🦷',
  },
  {
    title: 'PixelForge Agency',
    category: 'Agency',
    desc: 'Bold creative agency portfolio with animations and case studies.',
    tags: ['Web Design', 'Branding', 'Animation'],
    color: '#e4ae32',
    emoji: '⚡',
  },
  {
    title: 'Summit Roofing Co.',
    category: 'Local Business',
    desc: 'Lead-focused contractor site with before/after gallery and quote forms.',
    tags: ['Web Design', 'Lead Gen', 'Mobile'],
    color: '#c9901a',
    emoji: '🏗️',
  },
  {
    title: 'Martinez Law Firm',
    category: 'Local Business',
    desc: 'Professional legal website with consultation booking and attorney bios.',
    tags: ['Web Design', 'SEO', 'Booking'],
    color: '#a97014',
    emoji: '⚖️',
  },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <section id="portfolio" className="py-24 relative" ref={ref}>
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Our Work
          </span>
          <h2 className="section-title mb-4">
            Recent <span className="gold-text">Projects</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            Real websites we've built for real businesses. Every project is custom — zero templates.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'text-dark-950 shadow-gold'
                  : 'glass text-dark-300 hover:text-white gold-border'
              }`}
              style={active === cat ? { background: 'linear-gradient(135deg, #e4ae32, #c9901a)' } : {}}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group glass rounded-2xl overflow-hidden card-hover gradient-border cursor-default"
              >
                {/* Preview area */}
                <div
                  className="relative h-48 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}15, ${project.color}05)`,
                  }}
                >
                  {/* Fake browser */}
                  <div className="w-[85%] bg-dark-900 rounded-xl overflow-hidden shadow-dark">
                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5">
                      <div className="w-2 h-2 rounded-full bg-red-400/60" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                      <div className="w-2 h-2 rounded-full bg-green-400/60" />
                      <div className="flex-1 bg-dark-800 rounded-full h-4 ml-2" />
                    </div>
                    <div className="p-3">
                      <div className="text-3xl mb-2 text-center">{project.emoji}</div>
                      <div className="space-y-1.5">
                        <div className="h-2 rounded-full bg-dark-700 w-3/4 mx-auto" />
                        <div className="h-2 rounded-full bg-dark-700 w-1/2 mx-auto" />
                      </div>
                      <div
                        className="mt-3 h-6 w-24 rounded-full mx-auto"
                        style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}99)` }}
                      />
                    </div>
                  </div>

                  {/* Link overlay */}
                  <motion.div
                    className="absolute inset-0 bg-dark-950/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <motion.div
                      className="glass-gold rounded-full px-5 py-2.5 flex items-center gap-2 text-gold-400 text-sm font-semibold"
                      whileHover={{ scale: 1.05 }}
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      View Project
                    </motion.div>
                  </motion.div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-white group-hover:text-gold-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <span className="text-xs text-gold-500 bg-gold-500/10 rounded-full px-3 py-1 ml-2 shrink-0">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-dark-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs text-dark-400 glass rounded-full px-3 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/14587870277"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Want a site like these? Let's talk →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
