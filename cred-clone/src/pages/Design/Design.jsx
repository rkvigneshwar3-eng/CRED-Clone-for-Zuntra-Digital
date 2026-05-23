import { motion } from 'framer-motion'

const designPrinciples = [
  {
    title: 'Glassmorphism',
    desc: 'frosted glass effects with translucent backgrounds, subtle borders, and backdrop blur for depth and elegance.',
    demo: 'glass',
  },
  {
    title: '3D Buttons',
    desc: 'elevated buttons with bold shadows and depth. press interactions that feel tactile and responsive.',
    demo: 'button3d',
  },
  {
    title: 'Bold Shadows',
    desc: 'striking offset shadows that create a sense of dimension and premium layering across the interface.',
    demo: 'shadow',
  },
  {
    title: 'Premium Cards',
    desc: 'meticulously crafted card layouts with gradient borders, subtle animations, and rich visual hierarchy.',
    demo: 'card',
  },
  {
    title: 'Smooth Hover Effects',
    desc: 'micro-interactions and transitions that respond to user input with fluid, natural motion.',
    demo: 'hover',
  },
  {
    title: 'Color System',
    desc: 'a dark-first palette with carefully selected accent colors that convey trust, exclusivity, and sophistication.',
    demo: 'color',
  },
]

const colorPalette = [
  { name: 'Void', hex: '#000000' },
  { name: 'Carbon', hex: '#0a0a0a' },
  { name: 'Graphite', hex: '#1a1a1a' },
  { name: 'Ash', hex: '#2d2d2d' },
  { name: 'Silver', hex: '#8a8a8a' },
  { name: 'Ivory', hex: '#ffffff' },
  { name: 'Magenta', hex: '#e91e8c' },
  { name: 'Violet', hex: '#7c3aed' },
]

function GlassDemo() {
  return (
    <div className="relative h-48 rounded-xl overflow-hidden bg-gradient-to-br from-purple-600/30 via-pink-500/20 to-blue-600/30">
      <div className="absolute inset-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500" />
          <div>
            <div className="h-3 w-20 bg-white/30 rounded" />
            <div className="h-2 w-14 bg-white/15 rounded mt-1.5" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-2 w-full bg-white/10 rounded" />
          <div className="h-2 w-3/4 bg-white/10 rounded" />
        </div>
      </div>
    </div>
  )
}

function Button3dDemo() {
  return (
    <div className="h-48 rounded-xl bg-[#0a0a0a] flex items-center justify-center gap-6 flex-wrap p-6">
      <button className="relative px-8 py-4 bg-white text-black font-semibold text-sm tracking-[2px] uppercase translate-y-0 hover:-translate-y-0.5 active:translate-y-0.5 transition-transform shadow-[4px_4px_0_0_rgba(233,30,140,1)] hover:shadow-[6px_6px_0_0_rgba(233,30,140,1)] active:shadow-[2px_2px_0_0_rgba(233,30,140,1)]">
        NEOPOP
      </button>
      <button className="relative px-8 py-4 bg-transparent border-2 border-white text-white font-semibold text-sm tracking-[2px] uppercase translate-y-0 hover:-translate-y-0.5 active:translate-y-0.5 transition-transform shadow-[4px_4px_0_0_rgba(124,58,237,1)] hover:shadow-[6px_6px_0_0_rgba(124,58,237,1)] active:shadow-[2px_2px_0_0_rgba(124,58,237,1)]">
        EXPLORE
      </button>
    </div>
  )
}

function ShadowDemo() {
  return (
    <div className="h-48 rounded-xl bg-[#0a0a0a] flex items-center justify-center gap-8 p-6">
      <div className="w-20 h-20 bg-white/10 border border-white/10 rounded-lg shadow-[8px_8px_0_0_rgba(233,30,140,0.3)]" />
      <div className="w-20 h-20 bg-white/10 border border-white/10 rounded-full shadow-[8px_8px_0_0_rgba(124,58,237,0.3)]" />
      <div className="w-20 h-20 bg-white/10 border border-white/10 rounded-lg shadow-[-4px_8px_0_0_rgba(59,130,246,0.3)] rotate-12" />
    </div>
  )
}

function CardDemo() {
  return (
    <div className="h-48 rounded-xl bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="w-full max-w-[280px] bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all">
        <div className="flex justify-between items-start mb-6">
          <div className="w-10 h-7 rounded bg-gradient-to-r from-amber-300 to-amber-500" />
          <span className="text-white/30 text-[10px] tracking-[2px]">PREMIUM</span>
        </div>
        <div className="space-y-1.5 mb-4">
          <div className="h-2 w-full bg-white/10 rounded" />
          <div className="h-2 w-2/3 bg-white/10 rounded" />
        </div>
        <div className="flex justify-between items-end">
          <span className="text-white/40 text-xs">•••• 4242</span>
          <span className="text-white/30 text-[10px]">12/28</span>
        </div>
      </div>
    </div>
  )
}

function HoverDemo() {
  return (
    <div className="h-48 rounded-xl bg-[#0a0a0a] flex items-center justify-center gap-4 p-6">
      {['scale', 'glow', 'slide'].map((type) => (
        <div
          key={type}
          className={`w-24 h-24 rounded-lg border border-white/10 flex items-center justify-center cursor-pointer transition-all duration-300
            ${type === 'scale' ? 'hover:scale-110 hover:border-white/30 bg-white/5' : ''}
            ${type === 'glow' ? 'hover:shadow-[0_0_20px_rgba(233,30,140,0.3)] hover:border-pink-500/30 bg-white/5' : ''}
            ${type === 'slide' ? 'hover:bg-white/10 hover:border-white/20 bg-white/5 relative overflow-hidden group' : ''}
          `}
        >
          <span className="text-white/40 text-[10px] tracking-[2px] uppercase">{type}</span>
          {type === 'slide' && (
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          )}
        </div>
      ))}
    </div>
  )
}

function ColorDemo() {
  return (
    <div className="h-48 rounded-xl bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="flex gap-3 flex-wrap justify-center">
        {colorPalette.map((c) => (
          <div key={c.name} className="flex flex-col items-center gap-2">
            <div
              className="w-12 h-12 rounded-lg border border-white/10"
              style={{ backgroundColor: c.hex }}
            />
            <span className="text-white/30 text-[9px] tracking-wider uppercase">{c.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const demoComponents = {
  glass: GlassDemo,
  button3d: Button3dDemo,
  shadow: ShadowDemo,
  card: CardDemo,
  hover: HoverDemo,
  color: ColorDemo,
}

export default function Design() {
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
            <p className="text-xs tracking-[4px] uppercase text-white/40 mb-6">DESIGN SYSTEM</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold italic leading-[1.05]">
              NeoPOP.
            </h1>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold italic leading-[1.1] text-white/40 mt-2">
              bold. vivid. premium.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-8 text-white/40 text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            CRED's design language is built on the NeoPOP system — a modern approach 
            that combines glassmorphism, 3D interactions, and bold visual hierarchy 
            to create interfaces that feel as premium as the experience they deliver.
          </motion.p>
        </div>
      </section>

      {/* Design Principles Grid */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {designPrinciples.map((principle, i) => {
              const DemoComponent = demoComponents[principle.demo]
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border border-white/8 rounded-2xl overflow-hidden hover:border-white/15 transition-colors"
                >
                  <DemoComponent />
                  <div className="p-8">
                    <h3 className="text-xl font-semibold mb-2">{principle.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{principle.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-16"
          >
            typography.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-white/40 text-xs tracking-[3px] uppercase mb-6">DISPLAY</p>
              <p className="font-serif text-6xl md:text-7xl font-bold italic leading-[1.1]">
                Playfair
                <br />
                Display
              </p>
              <p className="text-white/30 text-sm mt-4">Used for headlines, hero text, and section titles. Conveys elegance and authority.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <p className="text-white/40 text-xs tracking-[3px] uppercase mb-6">BODY</p>
              <p className="text-5xl md:text-6xl font-light leading-[1.2]">
                Inter
              </p>
              <p className="text-white/30 text-sm mt-4">Used for body copy, labels, and UI elements. Clean, modern, and highly readable.</p>
              <div className="mt-6 space-y-2">
                <p className="text-xs tracking-[4px] uppercase text-white/50">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                <p className="text-xs tracking-[2px] text-white/30">abcdefghijklmnopqrstuvwxyz</p>
                <p className="text-xs tracking-[2px] text-white/30">0123456789</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Buttons Showcase */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl font-bold italic mb-16"
          >
            components.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Primary Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-white/8 rounded-xl p-8"
            >
              <p className="text-white/40 text-xs tracking-[3px] uppercase mb-8">PRIMARY</p>
              <button className="w-full px-6 py-4 bg-white text-black font-semibold text-sm tracking-[2px] uppercase shadow-[5px_5px_0_0_rgba(233,30,140,1)] hover:shadow-[7px_7px_0_0_rgba(233,30,140,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-[2px_2px_0_0_rgba(233,30,140,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all">
                DOWNLOAD CRED
              </button>
            </motion.div>

            {/* Secondary Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="border border-white/8 rounded-xl p-8"
            >
              <p className="text-white/40 text-xs tracking-[3px] uppercase mb-8">SECONDARY</p>
              <button className="w-full px-6 py-4 border-2 border-white text-white font-semibold text-sm tracking-[2px] uppercase shadow-[5px_5px_0_0_rgba(124,58,237,1)] hover:shadow-[7px_7px_0_0_rgba(124,58,237,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-[2px_2px_0_0_rgba(124,58,237,1)] active:translate-x-0.5 active:translate-y-0.5 transition-all">
                KNOW MORE
              </button>
            </motion.div>

            {/* Ghost Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="border border-white/8 rounded-xl p-8"
            >
              <p className="text-white/40 text-xs tracking-[3px] uppercase mb-8">GHOST</p>
              <div className="w-full">
                <a href="#" className="arrow-btn w-full justify-center">
                  <span>EXPLORE</span>
                  <svg width="19" height="8" viewBox="0 0 32 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 4.87494H0.875L0.875 7.12494H2L2 4.87494ZM2 7.12494L30.5 7.12494V4.87494L2 4.87494L2 7.12494ZM25.0685 4.7589e-08C25.0685 3.89997 28.1374 7.125 32 7.125L32 4.875C29.449 4.875 27.3185 2.72744 27.3185 -4.7589e-08L25.0685 4.7589e-08ZM32 4.875C28.1374 4.875 25.0684 8.09999 25.0684 12H27.3184C27.3184 9.27259 29.4489 7.125 32 7.125V4.875Z" fill="white"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
