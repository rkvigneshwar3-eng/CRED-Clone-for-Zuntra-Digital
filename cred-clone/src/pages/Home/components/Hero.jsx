import { motion } from 'framer-motion'
import { ArrowIcon } from './Navbar'

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/hero-desktop-poster.jpg?tr=q-95"
          className="w-full h-full object-cover"
        >
          <source
            src="https://web-images.credcdn.in/v2/_next/assets/videos/landing/desktop/hero-desktop.mp4?tr=q-95"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6"
        >
          crafted for the
          <br />
          creditworthy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/60 text-sm md:text-base max-w-lg leading-relaxed mb-10"
        >
          CRED is a members-only club that enables the
          <br className="hidden md:block" />
          trustworthy to make financial progress
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="hidden md:block"
        >
          <a href="#" className="arrow-btn">
            <span>DOWNLOAD CRED</span>
            <ArrowIcon />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
