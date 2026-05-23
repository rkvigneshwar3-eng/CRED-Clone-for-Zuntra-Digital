import { motion } from 'framer-motion'

export default function Rewards() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          loop
          muted
          playsInline
          preload="metadata"
          autoPlay
          poster="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/rewards-desktop-poster.jpg?tr=q-95"
          className="w-full h-full object-cover"
        >
          <source
            src="https://web-images.credcdn.in/v2/_next/assets/videos/landing/desktop/rewards-desktop-final.mp4?tr=q-95"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-screen text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-4xl md:text-6xl lg:text-8xl font-bold italic leading-[1.1] mb-6"
        >
          feel the odds fall
          <br />
          in your favor
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/50 text-sm md:text-base max-w-2xl leading-relaxed"
        >
          unlock cashback, exclusive rewards from select brands, and special access to
          <br className="hidden md:block" />
          curated products and experiences.
        </motion.p>
      </div>
    </section>
  )
}
