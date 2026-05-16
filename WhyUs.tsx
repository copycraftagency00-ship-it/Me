'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaBolt, FaGem, FaMobile, FaLeaf,
  FaDollarSign, FaChartLine, FaTrophy, FaComments,
} from 'react-icons/fa'

const features = [
  {
    icon: FaBolt,
    title: 'Fast Delivery',
    desc: 'Your website delivered in 7–14 days. We respect your time and your launch deadlines.',
  },
  {
    icon: FaGem,
    title: 'Premium Design',
    desc: 'Every pixel crafted to feel expensive. Our websites look like they cost 10x more.',
  },
  {
    icon: FaMobile,
    title: 'Mobile Responsive',
    desc: 'Pixel-perfect on every device — phone, tablet, and desktop without compromise.',
  },
  {
    icon: FaLeaf,
    title: 'SEO Friendly',
    desc: 'Built with search engines in mind so customers can find you on Google.',
  },
  {
    icon: FaDollarSign,
    title: 'Affordable Pricing',
    desc: 'Premium quality at a price that makes sense for growing businesses. Starting at $500.',
  },
  {
    icon: FaChartLine,
    title: 'High Conversion Design',
    desc: 'Every element is placed to turn website visitors into paying customers.',
  },
  {
    icon: FaTrophy,
    title: 'Business Growth Focused',
    desc: 'We don\'t just build websites — we build tools that grow your business.',
  },
  {
    icon: FaComments,
    title: 'Easy Communication',
    desc: 'Direct communication on WhatsApp. No tickets, no delays — just fast answers.',
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* BG decoration */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(228,174,50,0.04) 0%, transparent 70%)' }}
      />

      <div className="container-max section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Why Choose Us
          </span>
          <h2 className="section-title mb-4">
            Why Businesses <span className="gold-text">Choose Us</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            We combine premium design with a business-first mindset to deliver results that matter.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass rounded-2xl p-6 card-hover gradient-border"
            >
              <motion.div
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl glass-gold mb-4"
                whileHover={{ scale: 1.15, rotate: 8 }}
              >
                <f.icon className="text-gold-400 text-base" />
              </motion.div>
              <h3 className="font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors duration-300">
                {f.title}
              </h3>
              <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
