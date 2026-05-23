import { motion } from 'framer-motion'

export default function PhoneTicker() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Video/Image Background */}
      <div className="absolute inset-0 z-0">
        <video
          muted
          playsInline
          preload="metadata"
          loop
          autoPlay
          poster="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/phone-ticker-desktop-poster-final.jpg?tr=q-95"
          className="w-full h-full object-cover"
        >
          <source
            src="https://web-images.credcdn.in/v2/_next/assets/videos/landing/desktop/phone-ticker-desktop-final.mp4?tr=q-95"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-screen pb-16 md:pb-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto text-center w-full">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
          >
            all that you deserve.
            <br />
            and some more.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
          >
            if you're a CRED member, you're already a step ahead. every
            <br className="hidden md:block" />
            experience you unlock takes you higher up the pedestal.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
