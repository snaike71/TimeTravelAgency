import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/assets/images/paris.png"
        >
          <source src="/assets/videos/teaser.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-linear-to-b from-dark-900/70 via-dark-900/40 to-dark-900" />
        <div className="absolute inset-0 bg-linear-to-r from-dark-900/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-1.5 border border-gold-400/40 rounded-full text-gold-400 text-sm font-medium tracking-widest uppercase">
            Agence de voyage temporel
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
        >
          Voyagez à travers
          <br />
          <span className="text-gold-400">le temps</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg sm:text-xl text-dark-200 max-w-2xl mb-10 leading-relaxed"
        >
          Découvrez des époques fascinantes, vivez des moments historiques uniques
          et créez des souvenirs qui transcendent le temps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#destinations"
            className="px-8 py-4 bg-gold-400 text-dark-900 font-semibold rounded-full text-lg hover:bg-gold-300 transition-all duration-300 hover:shadow-xl hover:shadow-gold-400/25 hover:-translate-y-0.5"
          >
            Explorer les destinations
          </a>
          <a
            href="#about"
            className="flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white rounded-full text-lg hover:bg-white/10 transition-all duration-300"
          >
            <Play className="w-5 h-5" />
            Découvrir l'agence
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-32 left-0 right-0 flex justify-center gap-12 sm:gap-20"
        >
          {[
            { value: '3', label: 'Époques' },
            { value: '2,847', label: 'Voyageurs' },
            { value: '99.9%', label: 'Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-gold-400 font-serif">
                {stat.value}
              </div>
              <div className="text-sm text-dark-300 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#destinations"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-gold-400/60" />
        </motion.div>
      </motion.a>
    </section>
  )
}
