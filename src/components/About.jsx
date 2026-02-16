import { motion } from 'framer-motion'
import { Shield, Zap, Heart, Award } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Sécurité maximale',
    description: 'Technologie de voyage temporel certifiée et protocoles de sécurité stricts pour chaque expédition.',
  },
  {
    icon: Zap,
    title: 'Technologie avancée',
    description: 'Nos capsules temporelles de dernière génération garantissent un voyage fluide et confortable.',
  },
  {
    icon: Heart,
    title: 'Expérience unique',
    description: 'Chaque voyage est personnalisé pour créer des souvenirs qui transcendent le temps.',
  },
  {
    icon: Award,
    title: 'Guides experts',
    description: 'Nos historiens et guides spécialisés vous accompagnent à chaque instant de votre aventure.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 bg-dark-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold-400 text-sm font-medium tracking-widest uppercase">
              À propos
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-3 mb-6">
              Pionniers du <span className="text-gold-400">voyage temporel</span>
            </h2>
            <p className="text-dark-200 text-lg leading-relaxed mb-6">
              Fondée en 2025, TimeTravel Agency est la première agence de voyage temporel
              de luxe au monde. Notre mission : rendre l'histoire accessible à tous
              en offrant des expériences immersives et sécurisées à travers les époques.
            </p>
            <p className="text-dark-300 leading-relaxed mb-8">
              Avec plus de 2 800 voyageurs satisfaits et un taux de satisfaction de 99,9%,
              nous sommes fiers de repousser les frontières du possible. Chaque voyage est
              une aventure unique, encadrée par nos experts en histoire et en technologie temporelle.
            </p>

            <div className="flex gap-8">
              <div>
                <div className="text-3xl font-bold text-gold-400 font-serif">150+</div>
                <div className="text-sm text-dark-400 mt-1">Voyages réalisés</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold-400 font-serif">25</div>
                <div className="text-sm text-dark-400 mt-1">Experts historiens</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold-400 font-serif">100%</div>
                <div className="text-sm text-dark-400 mt-1">Retour garanti</div>
              </div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-dark-700/50 rounded-2xl border border-white/5 hover:border-gold-400/20 transition-all group"
              >
                <feature.icon className="w-10 h-10 text-gold-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-dark-300 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
