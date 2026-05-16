'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaWhatsapp, FaCheckCircle } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

const features = [
  'Professional Custom Website',
  'Mobile Responsive Design',
  'Contact Form Included',
  'WhatsApp Integration',
  'Basic SEO Optimization',
  'Fast Loading Speed',
  'SSL Certificate',
  'Premium Design Quality',
  'Revisions Included',
  'Launch Support',
]

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" className="py-24 relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(228,174,50,0.06) 0%, transparent 65%)' }}
      />

      <div className="container-max section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Investment
          </span>
          <h2 className="section-title mb-4">
            Simple <span className="gold-text">Pricing</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            Transparent pricing with no hidden fees. Every project starts with a free consultation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative">
            {/* Glow */}
            <div
              className="absolute -inset-1 rounded-3xl blur-xl opacity-30"
              style={{ background: 'linear-gradient(135deg, #e4ae32, #c9901a)' }}
            />

            <div className="relative glass rounded-3xl overflow-hidden gradient-border">
              {/* Top badge */}
              <div
                className="text-center py-3 text-dark-950 text-xs font-bold tracking-widest uppercase"
                style={{ background: 'linear-gradient(135deg, #e4ae32, #c9901a)' }}
              >
                <HiSparkles className="inline mr-1" />
                Starter Package — Most Popular
              </div>

              <div className="p-10">
                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-start justify-center gap-1">
                    <span className="text-gold-400 text-2xl font-semibold mt-3">$</span>
                    <span className="text-7xl font-display font-bold gold-text leading-none">500</span>
                  </div>
                  <p className="text-dark-400 text-sm mt-2">starting price — one-time payment</p>
                  <p className="text-dark-500 text-xs mt-1 italic">Final price depends on project scope</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-10">
                  {features.map((f, i) => (
                    <motion.li
                      key={f}
                      className="flex items-center gap-3 text-dark-300 text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.06 }}
                    >
                      <FaCheckCircle className="text-gold-400 shrink-0" />
                      {f}
                    </motion.li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.a
                  href="https://wa.me/14587870277"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaWhatsapp className="text-lg" />
                  Start Your Website
                </motion.a>

                <p className="text-center text-dark-500 text-xs mt-4">
                  Free consultation · No commitment required
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Custom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <p className="text-dark-400 text-sm">
            Need something more custom?{' '}
            <a
              href="https://wa.me/14587870277"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:text-gold-300 transition-colors font-medium"
            >
              Chat with us on WhatsApp
            </a>{' '}
            for a personalized quote.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
