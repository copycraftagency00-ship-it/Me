'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import CountUp from 'react-countup'

const stats = [
  { value: 100, suffix: '+', label: 'Websites Delivered', icon: '🌐' },
  { value: 80, suffix: '+', label: 'Happy Clients', icon: '😊' },
  { value: 5, suffix: '+', label: 'Years Experience', icon: '⭐' },
  { value: 95, suffix: '%', label: 'Client Satisfaction', icon: '🏆' },
]

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Glow line top */}
      <div className="glow-line mb-0" />

      <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-900/50 to-dark-950" />

      <div className="container-max section-padding relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center group"
            >
              <motion.div
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl glass-gold mb-4 text-2xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {stat.icon}
              </motion.div>

              <div className="text-4xl lg:text-5xl font-display font-bold mb-2">
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    delay={i * 0.2}
                    className="gold-text counter-value"
                  />
                ) : (
                  <span className="gold-text">0</span>
                )}
                <span className="gold-text">{stat.suffix}</span>
              </div>

              <p className="text-dark-400 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Glow line bottom */}
      <div className="glow-line mt-0" />
    </section>
  )
}
