import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Clock, MapPin, ChevronRight, X, Play } from 'lucide-react'

export default function DestinationCard({ destination, index, onBook }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, delay: index * 0.15 }}
        className="group relative bg-dark-700/50 rounded-2xl overflow-hidden border border-white/5 hover:border-gold-400/30 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-400/10"
      >
        {/* Image */}
        <div className="relative h-64 sm:h-72 overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-dark-800 via-dark-800/20 to-transparent" />

          {/* Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-dark-900/70 backdrop-blur-sm rounded-full text-xs font-medium text-gold-400 border border-gold-400/20">
            {destination.period}
          </div>

          {/* Price */}
          <div className="absolute top-4 right-4 px-3 py-1 bg-gold-400/90 backdrop-blur-sm rounded-full text-xs font-bold text-dark-900">
            {destination.price} €
          </div>

          {/* Video overlay icon */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={() => setShowModal(true)}
              className="p-4 bg-gold-400/90 rounded-full hover:bg-gold-300 transition-colors shadow-lg"
            >
              <Play className="w-6 h-6 text-dark-900" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
              {destination.name}
            </h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
              <span className="text-sm text-dark-200">{destination.rating}</span>
            </div>
          </div>

          <p className="text-sm text-gold-400/80 font-medium mb-3">{destination.subtitle}</p>
          <p className="text-dark-300 text-sm leading-relaxed mb-4">
            {destination.shortDescription}
          </p>

          <div className="flex items-center gap-4 mb-5 text-xs text-dark-300">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {destination.duration}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {destination.name}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 py-3 border border-white/10 text-white text-sm font-medium rounded-xl hover:bg-white/5 transition-all"
            >
              En savoir plus
            </button>
            <button
              onClick={() => onBook(destination)}
              className="flex-1 py-3 bg-gold-400 text-dark-900 text-sm font-semibold rounded-xl hover:bg-gold-300 transition-all flex items-center justify-center gap-1"
            >
              Réserver <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-dark-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-dark-900/70 rounded-full text-white hover:bg-dark-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video */}
            <div className="relative h-64 sm:h-80">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover rounded-t-2xl"
              >
                <source src={destination.video} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-linear-to-t from-dark-700 to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-white">
                    {destination.name}
                  </h2>
                  <p className="text-gold-400 font-medium">{destination.subtitle}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gold-400">{destination.price} €</div>
                  <div className="text-sm text-dark-300">{destination.duration}</div>
                </div>
              </div>

              <p className="text-dark-200 leading-relaxed mb-6">{destination.longDescription}</p>

              <h4 className="text-lg font-semibold text-white mb-3">Points forts</h4>
              <ul className="space-y-2 mb-6">
                {destination.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 text-dark-200">
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full" />
                    {h}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  setShowModal(false)
                  onBook(destination)
                }}
                className="w-full py-4 bg-gold-400 text-dark-900 font-semibold rounded-xl text-lg hover:bg-gold-300 transition-all"
              >
                Réserver ce voyage — {destination.price} €
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}
