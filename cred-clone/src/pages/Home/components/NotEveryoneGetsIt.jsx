import { motion } from 'framer-motion'
import { ArrowIcon } from './Navbar'

export default function NotEveryoneGetsIt() {
  return (
    <section className="relative bg-black py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 flex flex-col md:flex-row items-center gap-12">
        {/* Light Image / Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex-1 flex items-center justify-center"
        >
          <div className="relative w-full max-w-md h-[500px] md:h-[600px]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-200/10 to-amber-100/5 rounded-sm" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/80 to-transparent -translate-x-1/2" />
            <div className="absolute left-1/2 top-1/3 w-48 h-48 bg-amber-100/20 blur-[80px] -translate-x-1/2 rounded-full" />
          </div>
        </motion.div>

        {/* Text Content */}
        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-8"
          >
            not everyone
            <br />
            gets it
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/40 text-sm md:text-base max-w-md leading-relaxed mb-10"
          >
            like all good things in life, earning a CRED membership
            is not easy; but the possibility of unlocking a greater
            future makes the effort worthwhile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="#" className="arrow-btn">
              <span>DOWNLOAD CRED</span>
              <ArrowIcon />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
