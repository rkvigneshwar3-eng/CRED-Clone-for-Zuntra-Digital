import { motion } from 'framer-motion'
import { CredLogo } from './Navbar'
import { Link } from 'react-router-dom'

const footerLinks = {
  upgrades: [
    { label: 'CRED money', href: '#' },
    { label: 'CRED mint', href: '#' },
    { label: 'CRED garage', href: '#' },
    { label: 'CRED cash+', href: '#' },
  ],
  payments: [
    { label: 'Scan & Pay', href: '#' },
    { label: 'Tap to Pay', href: '#' },
    { label: 'Pay anyone', href: '#' },
    { label: 'RuPay cards on UPI', href: '#' },
  ],
  company: [
    { label: 'about CRED', href: '#' },
    { label: 'careers', href: '#' },
  ],
  insiderPerks: [
    { label: 'upgrade to UPI', href: '#' },
  ],
  design: [
    { label: 'NeoPOP', href: '#' },
    { label: 'manifesto', href: '#' },
  ],
  resources: [
    { label: 'partner with us', href: '#' },
    { label: 'calculators', href: '#' },
    { label: 'articles', href: '#' },
    { label: 'tech blog', href: '#' },
    { label: 'credit score guide', href: '#' },
    { label: 'credit card payment guide', href: '#' },
    { label: 'customer care', href: '#' },
    { label: 'Dreampurse (HipBar)', href: '#' },
  ],
  policy: [
    { label: 'transaction & user verification', href: '#' },
    { label: 'Google API disclosure', href: '#' },
    { label: 'UPI FAQ & grievances', href: '#' },
    { label: 'returns and refunds', href: '#' },
    { label: 'security', href: '#' },
    { label: 'equal opportunity policy', href: '#' },
    { label: 'investor relations', href: '#' },
    { label: 'other disclosures', href: '#' },
  ],
}

function FooterSection({ title, links }) {
  return (
    <div className="mb-8">
      <h4 className="text-xs tracking-[4px] uppercase text-white/60 mb-4">{title}</h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-white/40 text-sm hover:text-white/70 transition-colors"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-16 md:pt-24 pb-8 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left: Logo + Security */}
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <CredLogo />
            </motion.div>

            <div className="mt-12">
              <img
                src="https://web-images.credcdn.in/v2/_next/assets/images/landing/security-final-2.png"
                alt="Security badges"
                className="h-10 opacity-60 mb-4"
                loading="lazy"
              />
              <p className="text-white/60 text-sm font-medium mb-2">
                complete security. no asterisks.
              </p>
              <p className="text-white/30 text-xs leading-relaxed">
                CRED encrypts all data and transactions to ensure a
                completely secure experience for our members.
              </p>
            </div>
          </div>

          {/* Right: Links */}
          <div className="lg:w-2/3">
            {/* New Launch Banner */}
            <div className="mb-12 border border-white/10 rounded-lg overflow-hidden">
              <div className="flex items-center justify-between p-4">
                <span className="text-xs tracking-[3px] uppercase text-white/60 border border-white/20 px-3 py-1">NEW LAUNCH</span>
              </div>
              <div className="bg-gradient-to-r from-blue-900/30 to-blue-600/20 p-6 flex items-center justify-center gap-4">
                <span className="text-white/80 text-sm tracking-[2px] uppercase">CRED INDUSIND BANK</span>
                <span className="text-white/60 text-xs tracking-[1px] uppercase">RUPAY CREDIT CARD</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2">
              <div>
                <FooterSection title="UPGRADES" links={footerLinks.upgrades} />
                <FooterSection title="PAYMENTS" links={footerLinks.payments} />
              </div>
              <div>
                <FooterSection title="COMPANY" links={footerLinks.company} />
                <FooterSection title="INSIDER PERKS" links={footerLinks.insiderPerks} />
                <FooterSection title="DESIGN" links={footerLinks.design} />
              </div>
              <div>
                <FooterSection title="RESOURCES" links={footerLinks.resources} />
                <FooterSection title="POLICY" links={footerLinks.policy} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            copyright © 2020-26 Dreamplug Technologies Pvt Ltd.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/30 text-xs hover:text-white/50 transition-colors">
              privacy policy
            </a>
            <a href="#" className="text-white/30 text-xs hover:text-white/50 transition-colors">
              terms and conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
