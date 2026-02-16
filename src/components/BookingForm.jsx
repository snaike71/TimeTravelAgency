import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Users, CreditCard, CheckCircle } from 'lucide-react'
import { destinations } from '../data/destinations'

export default function BookingForm({ destination, onClose }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    destination: destination?.id || '',
    date: '',
    travelers: 1,
    name: '',
    email: '',
    phone: '',
    notes: '',
  })

  const selectedDest =
    destinations.find((d) => d.id === formData.destination) || destination

  const handleSubmit = (e) => {
    e.preventDefault()
    setStep(3)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-dark-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-dark-700 rounded-full text-dark-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    step >= s
                      ? 'bg-gold-400 text-dark-900'
                      : 'bg-dark-600 text-dark-300'
                  }`}
                >
                  {step > s ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 h-0.5 ${
                      step > s ? 'bg-gold-400' : 'bg-dark-600'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Destination & Date */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-serif font-bold text-white mb-2">
                  Planifiez votre voyage
                </h2>
                <p className="text-dark-300 mb-6">
                  Choisissez votre destination et vos dates.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-dark-200 mb-1.5 block">
                      Destination
                    </label>
                    <select
                      value={formData.destination}
                      onChange={(e) =>
                        setFormData({ ...formData, destination: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold-400/50"
                    >
                      <option value="">Sélectionnez une destination</option>
                      {destinations.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} — {d.subtitle} ({d.price} €)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-dark-200 mb-1.5 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Date de départ
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold-400/50"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-dark-200 mb-1.5 flex items-center gap-2">
                      <Users className="w-4 h-4" /> Nombre de voyageurs
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={formData.travelers}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          travelers: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold-400/50"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!formData.destination || !formData.date}
                  className="w-full mt-6 py-3 bg-gold-400 text-dark-900 font-semibold rounded-xl hover:bg-gold-300 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continuer
                </button>
              </motion.div>
            )}

            {/* Step 2: Personal Info */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-serif font-bold text-white mb-2">
                  Vos informations
                </h2>
                <p className="text-dark-300 mb-6">
                  Renseignez vos coordonnées pour la réservation.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-dark-200 mb-1.5 block">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Jean Dupont"
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-gold-400/50"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-dark-200 mb-1.5 block">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="jean@email.com"
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-gold-400/50"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-dark-200 mb-1.5 block">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+33 6 12 34 56 78"
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-gold-400/50"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-dark-200 mb-1.5 block">
                      Notes / demandes spéciales
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      rows={3}
                      placeholder="Allergies, préférences, questions..."
                      className="w-full px-4 py-3 bg-dark-700 border border-white/10 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-gold-400/50 resize-none"
                    />
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-3 border border-white/10 text-white rounded-xl hover:bg-white/5 transition-all"
                    >
                      Retour
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-gold-400 text-dark-900 font-semibold rounded-xl hover:bg-gold-300 transition-all flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" /> Confirmer
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 10 }}
                >
                  <CheckCircle className="w-20 h-20 text-gold-400 mx-auto mb-6" />
                </motion.div>
                <h2 className="text-2xl font-serif font-bold text-white mb-3">
                  Réservation confirmée !
                </h2>
                <p className="text-dark-300 mb-2">
                  Merci <span className="text-white">{formData.name}</span> !
                </p>
                <p className="text-dark-300 mb-6">
                  Votre voyage vers{' '}
                  <span className="text-gold-400 font-semibold">
                    {selectedDest?.name}
                  </span>{' '}
                  est en cours de préparation.
                </p>
                <p className="text-sm text-dark-400 mb-8">
                  Un email de confirmation sera envoyé à{' '}
                  <span className="text-dark-200">{formData.email}</span>
                </p>
                <button
                  onClick={onClose}
                  className="px-8 py-3 bg-gold-400 text-dark-900 font-semibold rounded-xl hover:bg-gold-300 transition-all"
                >
                  Fermer
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}
