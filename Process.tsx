'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    step: '01',
    title: 'Tell Us About Your Business',
    desc: 'Chat with us on WhatsApp or fill out our contact form. Tell us your goals, industry, and what you need from your website.',
    icon: '💬',
  },
  {
    step: '02',
    title: 'We Design Your Website',
    desc: 'Our team crafts a custom design tailored to your brand. Every detail is built specifically for your business — no templates.',
    icon: '🎨',
  },
  {
    step: '03',
    title: 'Review & Revisions',
    desc: 'You review the design and request any changes. We refine until you\'re 100% happy. Your satisfaction is our priority.',
    icon: '✅',
  },
  {
    step: '04',
    title: 'Launch Your Website',
    desc: 'We handle all the technical setup — hosting, domain, SSL, and going live. Your website launches and starts working for you.',
    icon: '🚀',
  },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Our Process
          </span>
          <h2 className="section-title mb-4">
            How It <span className="gold-text">Works</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            A simple 4-step process from idea to a live, professional website.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px">
            <motion.div
              className="h-full"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(228,174,50,0.4), transparent)' }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3 }}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-center group"
              >
                {/* Icon circle */}
                <div className="relative inline-block mb-6">
                  <motion.div
                    className="w-16 h-16 rounded-full glass-gold flex items-center justify-center text-3xl relative z-10 border border-gold-500/30"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {step.icon}
                  </motion.div>
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: '1px solid rgba(228,174,50,0.3)' }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  />
                </div>

                {/* Step number */}
                <div className="text-gold-400/40 font-display font-bold text-xs tracking-widest mb-2">
                  STEP {step.step}
                </div>

                <h3 className="font-semibold text-white text-lg mb-3 group-hover:text-gold-400 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="https://wa.me/14587870277"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex"
          >
            Start Step 1 Today
          </a>
        </motion.div>
      </div>
    </section>
  )
}
