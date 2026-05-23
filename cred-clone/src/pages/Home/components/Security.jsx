import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const securityWords = [
  'all', 'your', 'personal', 'data', 'and',
  'transactions', 'are', 'encrypted', 'and',
  'secured.', "there's", 'no', 'room', 'for', 'mistakes',
  'because', 'we', "didn't", 'leave', 'any.'
]

export default function Security() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: '-100px' })

  return (
    <section className="bg-black py-24 md:py-40 px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs md:text-sm tracking-[6px] uppercase text-white/80 mb-16 md:mb-24"
        >
          YOUR DATA ISN'T OUR BUSINESS. KEEPING IT SAFE IS.
        </motion.h3>

        <div ref={ref}>
          <p className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.3] md:leading-[1.25]">
            {securityWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.15 }}
                animate={isInView ? { opacity: i < 1 ? 1 : 0.35 } : { opacity: 0.15 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="inline-block mr-[0.3em]"
              >
                {word}{' '}
              </motion.span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
