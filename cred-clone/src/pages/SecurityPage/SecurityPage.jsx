import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowIcon } from '../../components/Navbar'

const securityFeatures = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1" fill="white" />
      </svg>
    ),
    title: 'end-to-end\nencryption',
    desc: 'all data transmitted between your device and CRED servers is encrypted using bank-grade 256-bit AES encryption.',
    tag: 'AES-256',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="1.5" />
      </svg>
    ),
    title: 'secure\npayments',
    desc: 'every transaction is verified through multi-factor authentication and monitored by advanced fraud detection systems.',
    tag: 'PCI-DSS',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
        <path d="M8 2h8" strokeWidth="0.5" />
      </svg>
    ),
    title: 'real-time\nmonitoring',
    desc: '24/7 security operations center monitoring for anomalous activity and potential threats across all systems.',
    tag: '24/7 SOC',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
      </svg>
    ),
    title: 'data\nprotection',
    desc: 'your personal data is never sold or shared. we follow strict data minimization principles and comply with all regulations.',
    tag: 'GDPR',
  },
]

const certifications = [
  { name: 'PCI DSS', desc: 'Level 1 certified' },
  { name: 'ISO 27001', desc: 'Information security' },
  { name: 'SOC 2', desc: 'Type II compliance' },
  { name: 'RBI', desc: 'Regulatory compliance' },
]

const securityLayers = [
  { layer: 'Application Layer', items: ['Input validation', 'Session management', 'CSRF protection', 'XSS prevention'] },
  { layer: 'Transport Layer', items: ['TLS 1.3', 'Certificate pinning', 'HSTS enforcement', 'Perfect forward secrecy'] },
  { layer: 'Data Layer', items: ['AES-256 encryption', 'Key rotation', 'Tokenization', 'Data masking'] },
  { layer: 'Infrastructure', items: ['DDoS protection', 'WAF rules', 'Network segmentation', 'Intrusion detection'] },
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

export default function SecurityPage() {
  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="min-h-[80vh] flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-xs tracking-[4px] uppercase text-white/40 mb-6">SECURITY</p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-[80px] font-bold uppercase leading-[1.1] tracking-wide">
              your data isn't
              <br />
              our business.
              <br />
              <span className="text-white/40">keeping it safe is.</span>
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-12 max-w-2xl"
          >
            <WordReveal
              text="all your personal data and transactions are encrypted and secured. there's no room for mistakes because we didn't leave any."
              className="text-lg md:text-xl text-white/50 leading-relaxed"
            />
          </motion.div>
        </div>
      </section>

      {/* Security Shield Visual */}
      <section className="py-20 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="w-48 h-48 md:w-64 md:h-64 relative">
              {/* Animated rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border border-white/5 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 border border-white/8 rounded-full"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 border border-white/10 rounded-full"
              />
              {/* Center shield */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
              </div>
            </div>
            <img
              src="https://web-images.credcdn.in/v2/_next/assets/images/landing/datasafe.png"
              alt="Data safe"
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 h-12 opacity-40"
            />
          </motion.div>
        </div>
      </section>

      {/* Security Feature Cards */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {securityFeatures.map((feature, i) => (
              <motion.div
                key={feature.tag}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-white/8 rounded-2xl p-8 md:p-10 hover:border-white/15 transition-all group relative overflow-hidden"
              >
                {/* Subtle bg glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-green-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="opacity-60 group-hover:opacity-100 transition-opacity">
                      {feature.icon}
                    </div>
                    <span className="text-[10px] tracking-[3px] uppercase text-white/30 border border-white/10 px-3 py-1 rounded-full">
                      {feature.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-[28px] md:text-[32px] font-bold leading-[1.15] whitespace-pre-line mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Layers */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-16"
          >
            defense in depth.
          </motion.h2>

          <div className="space-y-0">
            {securityLayers.map((layer, i) => (
              <motion.div
                key={layer.layer}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-t border-white/8 py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start group"
              >
                <div className="md:col-span-1 text-white/20 text-sm font-mono">
                  0{i + 1}
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-lg font-semibold group-hover:text-white transition-colors">
                    {layer.layer}
                  </h3>
                </div>
                <div className="md:col-span-8 flex flex-wrap gap-3">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="text-white/40 text-xs tracking-[1px] border border-white/8 px-4 py-2 rounded-full hover:border-white/20 hover:text-white/60 transition-all"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-16"
          >
            certified. compliant.
            <br />
            <span className="text-white/40">no asterisks.</span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-white/8 rounded-xl p-8 text-center hover:border-white/15 transition-all"
              >
                <div className="font-serif text-2xl md:text-3xl font-bold mb-2">{cert.name}</div>
                <p className="text-white/40 text-xs tracking-[1px]">{cert.desc}</p>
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
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold italic mb-4"
          >
            your trust, secured.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-lg mb-12 max-w-md"
          >
            complete security. no asterisks.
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
