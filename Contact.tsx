'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaWhatsapp, FaInstagram, FaArrowRight, FaCheckCircle } from 'react-icons/fa'
import toast from 'react-hot-toast'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)

    // Simulate form submission — replace with your actual endpoint
    await new Promise(r => setTimeout(r, 1500))

    setLoading(false)
    setSent(true)
    toast.success('Message sent! We\'ll reach out within 24 hours.')
    setForm({ name: '', business: '', email: '', phone: '', message: '' })
  }

  const inputClass = (field: string) =>
    `w-full bg-dark-900 border rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-dark-500 outline-none transition-all duration-300 focus:border-gold-400/60 focus:ring-1 focus:ring-gold-400/20 ${
      errors[field] ? 'border-red-500/60' : 'border-white/8 hover:border-white/15'
    }`

  return (
    <section id="contact" className="py-24 relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 0% 100%, rgba(228,174,50,0.06) 0%, transparent 50%)' }}
      />

      <div className="container-max section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Get Started
          </span>
          <h2 className="section-title mb-4">
            Let&apos;s Build Your <span className="gold-text">Website</span>
          </h2>
          <p className="text-dark-400 max-w-xl mx-auto text-lg">
            Ready to get a website that works as hard as you do? Reach out and we&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Left — CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* WhatsApp card */}
            <a
              href="https://wa.me/14587870277"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 glass rounded-2xl p-6 group gradient-border hover:bg-white/5 transition-all duration-300 card-hover"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-500/15 border border-green-500/30 flex items-center justify-center shrink-0">
                <FaWhatsapp className="text-green-400 text-2xl" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white group-hover:text-green-400 transition-colors">
                  Chat on WhatsApp
                </p>
                <p className="text-dark-400 text-sm mt-0.5">+1 (458) 787-0277</p>
                <p className="text-dark-500 text-xs mt-1">Usually replies within 1 hour</p>
              </div>
              <FaArrowRight className="text-dark-600 group-hover:text-green-400 transition-colors" />
            </a>

            {/* Instagram card */}
            <a
              href="https://instagram.com/youragency" // ← Replace with your handle
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 glass rounded-2xl p-6 group gradient-border hover:bg-white/5 transition-all duration-300 card-hover"
            >
              <div className="w-14 h-14 rounded-2xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center shrink-0">
                <FaInstagram className="text-pink-400 text-2xl" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white group-hover:text-pink-400 transition-colors">
                  Follow on Instagram
                </p>
                <p className="text-dark-400 text-sm mt-0.5">@youragency</p>{/* ← Replace */}
                <p className="text-dark-500 text-xs mt-1">Portfolio & behind-the-scenes</p>
              </div>
              <FaArrowRight className="text-dark-600 group-hover:text-pink-400 transition-colors" />
            </a>

            {/* Promise box */}
            <div className="glass-gold rounded-2xl p-6">
              <h4 className="font-semibold text-gold-400 mb-4">What Happens Next?</h4>
              <ul className="space-y-3">
                {[
                  'We review your message within 24 hours',
                  'Free consultation call or WhatsApp chat',
                  'Custom quote with no commitment',
                  'Project kicks off in as little as 48 hours',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-dark-300 text-sm">
                    <FaCheckCircle className="text-gold-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8 gradient-border">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="font-semibold text-white text-xl mb-2">Message Sent!</h3>
                  <p className="text-dark-400 text-sm">
                    We&apos;ll reach out within 24 hours. In the meantime, feel free to WhatsApp us.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-secondary mt-6 text-sm"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label className="block text-dark-400 text-xs font-medium mb-1.5">Your Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-dark-400 text-xs font-medium mb-1.5">Business Name</label>
                    <input
                      name="business"
                      value={form.business}
                      onChange={handleChange}
                      placeholder="Your Business LLC"
                      className={inputClass('business')}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-dark-400 text-xs font-medium mb-1.5">Email *</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@business.com"
                        className={inputClass('email')}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-dark-400 text-xs font-medium mb-1.5">Phone</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className={inputClass('phone')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-dark-400 text-xs font-medium mb-1.5">Tell us about your project *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="What type of website do you need? What's your industry? Any specific features?"
                      rows={4}
                      className={`${inputClass('message')} resize-none`}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center text-base disabled:opacity-60 disabled:cursor-not-allowed"
                    whileHover={loading ? {} : { scale: 1.02 }}
                    whileTap={loading ? {} : { scale: 0.98 }}
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-dark-950/30 border-t-dark-950 rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Get Your Website Today
                        <FaArrowRight />
                      </>
                    )}
                  </motion.button>

                  <p className="text-dark-600 text-xs text-center">
                    No spam, no commitment. Free consultation included.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
