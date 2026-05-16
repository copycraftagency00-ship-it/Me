'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa'

const reviews = [
  {
    name: 'James Morales',
    business: 'Morales Plumbing & Heating',
    avatar: 'JM',
    rating: 5,
    text: 'Super professional work. They delivered our website in 9 days and my phone started ringing more within the first week. Best investment I\'ve ever made for the business.',
    color: '#e4ae32',
  },
  {
    name: 'Sofia Ramirez',
    business: 'SR Legal Consulting',
    avatar: 'SR',
    rating: 5,
    text: 'Our business finally looks premium online. Clients actually comment on how professional our website looks. Bookings are up 40% since launch. Absolutely worth every penny.',
    color: '#c9901a',
  },
  {
    name: 'Dr. David Kim',
    business: 'Bright Smile Dental',
    avatar: 'DK',
    rating: 5,
    text: 'Fast delivery and amazing website. They understood exactly what I needed without me having to explain things 10 times. Communication was smooth and the end result is stunning.',
    color: '#a97014',
  },
  {
    name: 'Tanya Chen',
    business: 'TC Interior Design Studio',
    avatar: 'TC',
    rating: 5,
    text: 'I was honestly shocked by the quality. The site looks like we spent $10,000 on it. Clients constantly comment on how beautiful our online presence is. Highly recommended.',
    color: '#e4ae32',
  },
  {
    name: 'Antonio Puente',
    business: 'Fuego Kitchen & Bar',
    avatar: 'AP',
    rating: 5,
    text: 'My restaurant is fully booked every weekend now. The website does the selling for me. The reservation form alone has been worth 10x the investment.',
    color: '#c9901a',
  },
  {
    name: 'Marcus Lee',
    business: 'Lee & Partners Accounting',
    avatar: 'ML',
    rating: 5,
    text: 'Working with WebCraft was seamless from start to finish. They\'re responsive, creative, and genuinely care about results. Our lead form submissions tripled after launch.',
    color: '#a97014',
  },
  {
    name: 'Rachel Torres',
    business: 'Luxe Salon & Spa',
    avatar: 'RT',
    rating: 5,
    text: 'I had a terrible website before. Now clients tell me it\'s the reason they chose us over competitors. The design is absolutely stunning and mobile works perfectly.',
    color: '#e4ae32',
  },
  {
    name: 'Brian Walsh',
    business: 'Summit Roofing Co.',
    avatar: 'BW',
    rating: 5,
    text: 'The quote form they built for us generates 15–20 leads a week now. Before we had almost nothing from online. Professional, affordable, and they deliver exactly what they promise.',
    color: '#c9901a',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: i * 0.08, type: 'spring' }}
        >
          <FaStar
            className={i < rating ? 'text-gold-400' : 'text-dark-700'}
            size={14}
          />
        </motion.div>
      ))}
    </div>
  )
}

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const perPage = 3
  const totalGroups = Math.ceil(reviews.length / perPage)

  const next = () => {
    setDirection(1)
    setCurrent(c => (c + 1) % totalGroups)
  }
  const prev = () => {
    setDirection(-1)
    setCurrent(c => (c - 1 + totalGroups) % totalGroups)
  }

  // Auto-advance
  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [])

  const visible = reviews.slice(current * perPage, current * perPage + perPage)

  return (
    <section id="reviews" className="py-24 relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(228,174,50,0.05) 0%, transparent 60%)' }}
      />

      <div className="container-max section-padding relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Client Reviews
          </span>
          <h2 className="section-title mb-4">
            What Clients <span className="gold-text">Say</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            Real words from real clients. We let our results speak for themselves.
          </p>
        </motion.div>

        {/* Carousel */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
          >
            {visible.map((review) => (
              <div
                key={review.name}
                className="glass rounded-2xl p-7 gradient-border flex flex-col gap-4"
              >
                <FaQuoteLeft className="text-gold-400/30 text-2xl" />
                <StarRating rating={review.rating} />
                <p className="text-dark-300 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-dark-950 font-bold text-sm shrink-0"
                    style={{ background: `linear-gradient(135deg, ${review.color}, ${review.color}99)` }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{review.name}</p>
                    <p className="text-dark-500 text-xs">{review.business}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <motion.button
            onClick={prev}
            className="glass w-10 h-10 rounded-full flex items-center justify-center text-dark-400 hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaChevronLeft />
          </motion.button>

          <div className="flex gap-2">
            {[...Array(totalGroups)].map((_, i) => (
              <motion.button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? '24px' : '8px',
                  height: '8px',
                  background: i === current
                    ? 'linear-gradient(135deg, #e4ae32, #c9901a)'
                    : 'rgba(255,255,255,0.15)',
                }}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            className="glass w-10 h-10 rounded-full flex items-center justify-center text-dark-400 hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaChevronRight />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
