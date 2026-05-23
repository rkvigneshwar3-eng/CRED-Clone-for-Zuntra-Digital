import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const storyWords = [
  'the', 'story', 'of', 'CRED', 'begins', 'with',
  'trust.', 'we', 'believe', 'individuals', "who've",
  'proven', 'their', 'trustworthiness', 'deserve',
  'better:', 'better', 'experiences,', 'better',
  'rewards,', 'better', 'rules.', 'this', 'is', 'the',
  'status', 'quo', "we're", 'building.', 'make', 'it',
  'to', 'the', 'club,', 'and', 'experience', 'the',
  'ascension', 'yourself.'
]

export default function Story() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: '-100px' })

  return (
    <section className="bg-black py-24 md:py-40 px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs md:text-sm tracking-[6px] uppercase text-white/80 text-center mb-16 md:mb-24"
        >
          NOT EVERYONE MAKES IT IN.
        </motion.h2>

        <div ref={ref} className="text-center">
          <p className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.3] md:leading-[1.25]">
            {storyWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.15 }}
                animate={isInView ? { opacity: i < 6 ? 1 : 0.4 } : { opacity: 0.15 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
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
