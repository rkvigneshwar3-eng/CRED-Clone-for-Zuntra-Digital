import { motion } from 'framer-motion'
import { ArrowIcon } from './Navbar'

const features = [
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/snp-logo-final.png',
    label: 'SCAN & PAY',
    title: 'scan & pay\nany UPI QR',
    href: '#',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/scan-n-pay.png',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/rupay-logo-final.png',
    label: 'UPI ON CREDIT',
    title: 'UPI payments.\non credit.',
    href: '#',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/cc-on-upi.png',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/tnp-logo-final.png',
    label: 'TAP TO PAY',
    title: 'tap your phone.\npay on credit.',
    href: '#',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/tap-n-pay.png',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/p2p-logo-final.png',
    label: 'PAY ANYONE',
    title: 'send money to\nany UPI app',
    href: '#',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/p2p.png',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/garage-logo-final.png',
    label: 'CRED GARAGE',
    title: "manage your\ncars' vitals",
    href: '#',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/garage.png',
  },
]

function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative overflow-hidden flex flex-col w-[340px] md:w-[380px] lg:w-[420px] h-[520px] md:h-[580px] flex-shrink-0 border border-white/10 rounded-md p-6 md:p-8"
      style={{
        backgroundImage: `url(${feature.bg})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'bottom',
      }}
    >
      <div className="text-white/50 text-[11px] tracking-[3px] uppercase mb-1 flex items-center gap-3">
        <img src={feature.icon} alt={feature.label} className="h-6 w-6 object-contain" />
        <span>{feature.label}</span>
      </div>

      <h3 className="font-serif text-[28px] md:text-[34px] font-bold leading-[1.15] mt-5 whitespace-pre-line">
        {feature.title}
      </h3>

      <div className="mt-auto">
        <a href={feature.href} className="arrow-btn inline-flex">
          <span>KNOW MORE</span>
          <ArrowIcon />
        </a>
      </div>
    </motion.div>
  )
}

export default function UpgradeLife() {
  return (
    <section className="bg-black py-24 md:py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-[1400px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold italic leading-[1.1] mb-12 md:mb-16"
        >
          upgrade your life.
          <br />
          bit by bit.
        </motion.h2>

        {/* Horizontal scroll container */}
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 snap-x snap-mandatory">
          {features.map((feature, i) => (
            <div key={i} className="snap-start flex-shrink-0">
              <FeatureCard feature={feature} index={i} />
            </div>
          ))}
        </div>

        {/* Scroll indicator bar */}
        <div className="mt-6 mx-auto max-w-[1400px]">
          <div className="h-[3px] bg-white/10 rounded-full">
            <div className="h-full w-3/5 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
