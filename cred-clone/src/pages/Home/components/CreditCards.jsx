import { motion } from 'framer-motion'

export default function CreditCards() {
  return (
    <section className="relative w-full min-h-[60vh] overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          loop
          muted
          playsInline
          preload="metadata"
          autoPlay
          poster="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/ccbp-fold-poster.jpg?tr=q-95"
          className="w-full h-full object-cover"
        >
          <source
            src="https://web-images.credcdn.in/v2/_next/assets/videos/landing/desktop/ccbp-fold-d.mp4?tr=q-95"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-end min-h-[60vh] pb-16 md:pb-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold italic leading-[1.1] mb-6"
          >
            do more with
            <br />
            your credit cards
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/50 text-sm md:text-base max-w-2xl leading-relaxed"
          >
            manage your credit cards better and improve your credit score:
            <br className="hidden md:block" />
            receive payment reminders, uncover hidden fees, get spending
            <br className="hidden md:block" />
            insights, and discover ways to maximize card benefits.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
