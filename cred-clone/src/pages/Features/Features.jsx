import { motion } from 'framer-motion'
import { ArrowIcon } from '../../components/Navbar'
import { FaCreditCard, FaSeedling, FaCar, FaBolt, FaPlane, FaShoppingBag } from 'react-icons/fa'

const features = [
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/snp-logo-final.png',
    label: 'CREDIT CARD BILLS',
    title: 'pay your credit\ncard bills',
    desc: 'never miss a payment. get reminders, track due dates, and pay all your credit card bills in one place.',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/scan-n-pay.png',
    color: 'from-pink-600/20 to-purple-900/20',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/rupay-logo-final.png',
    label: 'REWARDS',
    title: 'earn rewards on\nevery payment',
    desc: 'unlock cashback, exclusive rewards from select brands, and special access to curated products and experiences.',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/cc-on-upi.png',
    color: 'from-purple-600/20 to-indigo-900/20',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/tnp-logo-final.png',
    label: 'CREDIT SCORE',
    title: 'track your\ncredit score',
    desc: 'check and refresh your credit score anytime. get insights on how to improve it and maintain a healthy financial status.',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/tap-n-pay.png',
    color: 'from-green-600/20 to-emerald-900/20',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/snp-logo-final.png',
    label: 'UPI PAYMENTS',
    title: 'scan & pay\nany UPI QR',
    desc: 'make instant UPI payments by scanning any QR code. fast, secure, and rewarding.',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/scan-n-pay.png',
    color: 'from-rose-600/20 to-pink-900/20',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/p2p-logo-final.png',
    label: 'CRED COINS',
    title: 'collect coins.\nredeem rewards.',
    desc: 'every bill payment earns you CRED coins. use them to unlock exclusive deals, cashback, and premium experiences.',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/p2p.png',
    color: 'from-amber-600/20 to-orange-900/20',
  },
  {
    icon: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/garage-logo-final.png',
    label: 'CASHBACK',
    title: 'cashback on\nevery transaction',
    desc: 'get real cashback on your payments. no gimmicks, no points — just money back in your account.',
    bg: 'https://web-images.credcdn.in/v2/_next/assets/images/landing/desktop/garage.png',
    color: 'from-cyan-600/20 to-blue-900/20',
  },
]

const products = [
  {
    name: 'CRED Money',
    desc: 'a digital bank account built for the creditworthy',
    icon: <FaCreditCard />,
  },
  {
    name: 'CRED Mint',
    desc: 'grow your savings with smart investments',
    icon: <FaSeedling />,
  },
  {
    name: 'CRED Garage',
    desc: "manage your cars' vitals in one place",
    icon: <FaCar />,
  },
  {
    name: 'CRED Cash+',
    desc: 'instant credit line for the trustworthy',
    icon: <FaBolt />,
  },
  {
    name: 'CRED Travel',
    desc: 'premium travel experiences for members',
    icon: <FaPlane />,
  },
  {
    name: 'CRED Store',
    desc: 'exclusive products at members-only prices',
    icon: <FaShoppingBag />,
  },
]

export default function Features() {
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
            <p className="text-xs tracking-[4px] uppercase text-white/40 mb-6">FEATURES</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold italic leading-[1.05]">
              do more with
              <br />
              your finances.
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-8 text-white/40 text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            manage your credit cards better, improve your credit score, earn rewards,
            and unlock premium financial experiences — all in one place.
          </motion.p>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative overflow-hidden border border-white/10 rounded-xl flex flex-col h-[480px]"
                style={{
                  backgroundImage: `url(${feature.bg})`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'cover',
                  backgroundPosition: 'bottom',
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-b ${feature.color} to-black/80`} />
                <div className="relative z-10 p-8 flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={feature.icon} alt={feature.label} className="h-6 w-6 object-contain" />
                    <span className="text-white/50 text-[11px] tracking-[3px] uppercase">{feature.label}</span>
                  </div>
                  <h3 className="font-serif text-[28px] md:text-[32px] font-bold leading-[1.15] whitespace-pre-line">
                    {feature.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mt-4 max-w-[280px]">
                    {feature.desc}
                  </p>
                  <div className="mt-auto">
                    <a href="#" className="arrow-btn inline-flex">
                      <span>KNOW MORE</span>
                      <ArrowIcon />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-16"
          >
            upgrade your life.
            <br />
            bit by bit.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-white/8 rounded-xl p-8 hover:border-white/20 hover:bg-white/[0.02] transition-all group cursor-pointer"
              >
                <div className="text-4xl mb-6">{product.icon}</div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors">
                  {product.name}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">{product.desc}</p>
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowIcon />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-8"
          >
            experience it yourself.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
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
