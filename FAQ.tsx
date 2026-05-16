'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'

const faqs = [
  {
    q: 'How long does a website take to build?',
    a: 'Most projects are completed within 7–14 business days, depending on the scope. Simple websites can be done faster. We\'ll give you a clear timeline before we start so there are no surprises.',
  },
  {
    q: 'Do you redesign existing websites?',
    a: 'Yes, absolutely. Website redesign is one of our most popular services. We\'ll take your existing site and transform it into a modern, high-performing website that represents your business the way it deserves.',
  },
  {
    q: 'Is a mobile version included?',
    a: 'Every website we build is 100% mobile-responsive by default. We design and test on all screen sizes — phone, tablet, and desktop — to ensure a perfect experience everywhere.',
  },
  {
    q: 'Can I request edits after the website is done?',
    a: 'Yes. Every project includes revision rounds during the build. After launch, we also offer maintenance packages if you want ongoing support and edits. Just reach out on WhatsApp and we\'ll take care of it.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. We don\'t disappear after launching your site. We provide post-launch support and are always reachable on WhatsApp for questions, updates, or issues that come up.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Our projects start at $500 for a professional business website. The final price depends on the number of pages, features, and complexity. We offer a free consultation where we\'ll give you a clear, no-commitment quote.',
  },
]

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass rounded-2xl overflow-hidden gradient-border"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left group"
        aria-expanded={open}
      >
        <span className={`font-semibold text-base pr-4 transition-colors duration-300 ${open ? 'text-gold-400' : 'text-white group-hover:text-gold-300'}`}>
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 w-8 h-8 rounded-full glass-gold flex items-center justify-center"
        >
          {open ? (
            <FaMinus className="text-gold-400 text-xs" />
          ) : (
            <FaPlus className="text-gold-400 text-xs" />
          )}
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6 text-dark-400 text-sm leading-relaxed border-t border-white/5 pt-4">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="faq" className="py-24 relative" ref={ref}>
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            FAQ
          </span>
          <h2 className="section-title mb-4">
            Frequently Asked <span className="gold-text">Questions</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            Have questions? We have answers. And if something isn't covered here — just WhatsApp us.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
