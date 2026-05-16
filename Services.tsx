'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaGlobe, FaRocket, FaPaintBrush, FaMobileAlt,
  FaSearch, FaHeadset,
} from 'react-icons/fa'

const services = [
  {
    icon: FaGlobe,
    title: 'Business Websites',
    desc: 'Professional, conversion-focused websites that represent your brand beautifully and turn visitors into customers.',
    color: '#e4ae32',
  },
  {
    icon: FaRocket,
    title: 'Landing Pages',
    desc: 'High-converting landing pages engineered to capture leads and drive sales for your campaigns and offers.',
    color: '#c9901a',
  },
  {
    icon: FaPaintBrush,
    title: 'Website Redesign',
    desc: 'Transform your outdated website into a modern, premium experience that makes your business stand out.',
    color: '#a97014',
  },
  {
    icon: FaMobileAlt,
    title: 'Mobile Optimization',
    desc: 'Fast, flawless mobile experiences optimized for the 70% of visitors browsing on their phones.',
    color: '#e4ae32',
  },
  {
    icon: FaSearch,
    title: 'SEO Optimization',
    desc: 'Get found on Google. We build every site with SEO best practices baked in from the ground up.',
    color: '#c9901a',
  },
  {
    icon: FaHeadset,
    title: 'Maintenance & Support',
    desc: 'We keep your website secure, fast, and up-to-date after launch — so you can focus on your business.',
    color: '#a97014',
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-24 relative" ref={ref}>
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            What We Offer
          </span>
          <h2 className="section-title mb-4">
            Our <span className="gold-text">Services</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            Everything your business needs to have a powerful, professional presence online.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative glass rounded-2xl p-8 card-hover gradient-border cursor-default"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at 30% 30%, ${svc.color}12 0%, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
                  style={{ background: `${svc.color}20`, border: `1px solid ${svc.color}30` }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <svc.icon style={{ color: svc.color }} className="text-xl" />
                </motion.div>

                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-400 transition-colors duration-300">
                  {svc.title}
                </h3>
                <p className="text-dark-400 leading-relaxed text-sm">
                  {svc.desc}
                </p>

                {/* Arrow */}
                <motion.div
                  className="mt-6 flex items-center gap-2 text-gold-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ x: -5 }}
                  whileHover={{ x: 0 }}
                >
                  Learn more →
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
