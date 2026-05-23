import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function AnimatedCounter({ target, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const increment = target / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start * 10) / 10)
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView, target, duration])

  return (
    <span ref={ref}>
      {typeof target === 'number' && target % 1 !== 0
        ? count.toFixed(1)
        : Math.floor(count)}
      {suffix}
    </span>
  )
}

const ratings = [
  {
    platform: 'APP STORE',
    rating: 4.8,
    reviews: '2.4M+',
    desc: 'ratings on iOS',
    stars: 5,
  },
  {
    platform: 'PLAY STORE',
    rating: 4.8,
    reviews: '5.1M+',
    desc: 'ratings on Android',
    stars: 5,
  },
]

const memberStats = [
  { value: 25, suffix: 'M+', label: 'trusted members' },
  { value: 4, suffix: 'L Cr+', label: 'bills paid on CRED', prefix: '₹' },
  { value: 35, suffix: '%', label: 'of India\'s premium card holders' },
  { value: 750, suffix: '+', label: 'minimum credit score' },
]

const testimonials = [
  {
    quote: 'CRED has completely changed how I manage my credit cards. the rewards are unmatched.',
    author: 'Rahul M.',
    role: 'CRED member since 2020',
    score: 820,
  },
  {
    quote: 'paying bills on time was never this rewarding. the cashback and coins keep me coming back.',
    author: 'Priya S.',
    role: 'CRED member since 2021',
    score: 790,
  },
  {
    quote: 'the credit score tracking alone is worth it. add rewards on top, and it\'s a no-brainer.',
    author: 'Arjun K.',
    role: 'CRED member since 2019',
    score: 850,
  },
  {
    quote: 'CRED Garage is such a thoughtful feature. managing my car\'s vitals alongside finances — brilliant.',
    author: 'Sneha D.',
    role: 'CRED member since 2022',
    score: 780,
  },
]

function StarRating({ filled = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill={i < filled ? '#fff' : 'none'} stroke={i < filled ? '#fff' : '#555'} strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="min-h-[70vh] flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-xs tracking-[4px] uppercase text-white/40 mb-6">TESTIMONIALS</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold italic leading-[1.05]">
              the proof
              <br />
              writes itself.
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-8 text-white/40 text-lg md:text-xl max-w-xl leading-relaxed"
          >
            trusted by millions. rated by millions. the numbers speak louder than words.
          </motion.p>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs tracking-[4px] uppercase text-white/40 mb-12"
          >
            MEMBER STATISTICS
          </motion.p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {memberStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-3">
                  {stat.prefix || ''}
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white/40 text-sm tracking-[1px]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Store & Play Store Ratings */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-16"
          >
            rated by millions.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ratings.map((r, i) => (
              <motion.div
                key={r.platform}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="border border-white/8 rounded-2xl p-10 md:p-12 hover:border-white/15 transition-colors"
              >
                <StarRating filled={r.stars} />
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-serif text-6xl md:text-7xl font-bold">
                    <AnimatedCounter target={r.rating} suffix="" duration={1.5} />
                  </span>
                  <span className="text-white/40 text-2xl">/5</span>
                </div>
                <p className="text-xs tracking-[3px] uppercase text-white/50 mt-4">{r.platform}</p>
                <div className="mt-6 pt-6 border-t border-white/5">
                  <p className="text-white/30 text-sm">
                    <span className="text-white/60 font-medium">{r.reviews}</span> {r.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Cards */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-16"
          >
            what members say.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-white/8 rounded-xl p-8 md:p-10 hover:border-white/15 transition-all group relative overflow-hidden"
              >
                {/* Subtle gradient glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/5 to-transparent rounded-bl-full" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-6">
                    <StarRating filled={5} />
                  </div>
                  <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 italic font-serif">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/90 font-medium text-sm">{t.author}</p>
                      <p className="text-white/30 text-xs mt-1">{t.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/20 text-[10px] tracking-[2px] uppercase">CREDIT SCORE</p>
                      <p className="text-white/50 font-serif text-lg font-bold">{t.score}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="border border-white/8 rounded-2xl p-12 md:p-20 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-pink-900/10" />
            <div className="relative z-10">
              <p className="text-xs tracking-[4px] uppercase text-white/40 mb-6">TRUSTED BY</p>
              <div className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold">
                <AnimatedCounter target={25} suffix="M+" duration={2.5} />
              </div>
              <p className="text-white/40 text-lg mt-4">creditworthy members across India</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
