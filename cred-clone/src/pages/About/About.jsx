import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowIcon } from '../../components/Navbar'

const trustPoints = [
  {
    number: '01',
    title: 'members-only access',
    desc: 'CRED is not for everyone. only individuals with a credit score of 750 or above can become members. this exclusivity ensures a community built on trust.',
  },
  {
    number: '02',
    title: 'rewarding trustworthiness',
    desc: 'every payment you make on CRED earns you rewards. we believe in celebrating financial discipline with exclusive perks and privileges.',
  },
  {
    number: '03',
    title: 'premium experiences',
    desc: 'from curated brand partnerships to exclusive access to products and events — CRED members unlock experiences that match their caliber.',
  },
  {
    number: '04',
    title: 'financial progress',
    desc: 'CRED helps you track spending, improve credit scores, and make informed financial decisions. your journey towards financial excellence starts here.',
  },
]

const stats = [
  { value: '25M+', label: 'trusted members' },
  { value: '750+', label: 'minimum credit score' },
  { value: '35%', label: 'of premium credit card holders' },
  { value: '₹4L Cr+', label: 'credit card bills paid' },
]

function WordReveal({ text, className }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0.15 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0.15 }}
          transition={{ duration: 0.5, delay: i * 0.04 }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  )
}

export default function About() {
  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-xs tracking-[4px] uppercase text-white/40 mb-6">ABOUT CRED</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold italic leading-[1.05]">
              not everyone
              <br />
              makes it in.
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-12 max-w-2xl"
          >
            <WordReveal
              text="the story of CRED begins with trust. we believe individuals who've proven their trustworthiness deserve better: better experiences, better rewards, better rules. this is the status quo we're building. make it to the club, and experience the ascension yourself."
              className="text-lg md:text-xl text-white/60 leading-relaxed"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center md:text-left"
              >
                <div className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
                  {stat.value}
                </div>
                <p className="text-white/40 text-sm tracking-[2px] uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Points */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-20"
          >
            built on trust.
            <br />
            designed for the worthy.
          </motion.h2>

          <div className="space-y-0">
            {trustPoints.map((point, i) => (
              <motion.div
                key={point.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border-t border-white/10 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 group"
              >
                <div className="md:col-span-1">
                  <span className="text-white/20 text-sm font-mono">{point.number}</span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold group-hover:text-white/90 transition-colors">
                    {point.title}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-white/40 text-base md:text-lg leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold italic mb-8"
          >
            ready to ascend?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-lg mb-12 max-w-md"
          >
            if your credit score makes the cut, we'll see you there.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <a href="https://app.cred.club/k63y/ciofyb98" className="arrow-btn">
              <span>DOWNLOAD CRED</span>
              <ArrowIcon />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
