import { motion } from 'framer-motion'
import { destinations } from '../data/destinations'
import DestinationCard from './DestinationCard'

export default function Destinations({ onBook }) {
  return (
    <section id="destinations" className="relative py-24 sm:py-32 px-4">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-linear-to-b from-transparent to-gold-400/30" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-gold-400 text-sm font-medium tracking-widest uppercase">
            Nos destinations
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            Choisissez votre <span className="text-gold-400">époque</span>
          </h2>
          <p className="text-dark-300 max-w-2xl mx-auto text-lg">
            Trois époques extraordinaires vous attendent. Chaque destination a été
            soigneusement sélectionnée pour offrir une expérience inoubliable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, index) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              index={index}
              onBook={onBook}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
