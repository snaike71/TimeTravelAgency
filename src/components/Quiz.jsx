import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Compass, ChevronRight, ChevronLeft, Sparkles, RotateCcw } from 'lucide-react'
import { destinations } from '../data/destinations'

const questions = [
  {
    question: "Quel type d'expérience recherchez-vous ?",
    options: [
      { label: 'Culturelle et artistique', scores: { 'paris-1889': 2, 'florence-1504': 3, 'cretace': 0 } },
      { label: 'Aventure et nature', scores: { 'paris-1889': 0, 'florence-1504': 0, 'cretace': 3 } },
      { label: 'Élégance et raffinement', scores: { 'paris-1889': 3, 'florence-1504': 2, 'cretace': 0 } },
    ],
  },
  {
    question: 'Votre période préférée ?',
    options: [
      { label: 'Histoire moderne (XIXe-XXe siècle)', scores: { 'paris-1889': 3, 'florence-1504': 0, 'cretace': 0 } },
      { label: 'Temps anciens et origines', scores: { 'paris-1889': 0, 'florence-1504': 0, 'cretace': 3 } },
      { label: 'Renaissance et classicisme', scores: { 'paris-1889': 1, 'florence-1504': 3, 'cretace': 0 } },
    ],
  },
  {
    question: 'Vous préférez :',
    options: [
      { label: "L'effervescence urbaine", scores: { 'paris-1889': 3, 'florence-1504': 2, 'cretace': 0 } },
      { label: 'La nature sauvage', scores: { 'paris-1889': 0, 'florence-1504': 0, 'cretace': 3 } },
      { label: "L'art et l'architecture", scores: { 'paris-1889': 1, 'florence-1504': 3, 'cretace': 0 } },
    ],
  },
  {
    question: 'Votre activité idéale :',
    options: [
      { label: 'Visiter des monuments', scores: { 'paris-1889': 3, 'florence-1504': 2, 'cretace': 0 } },
      { label: 'Observer la faune', scores: { 'paris-1889': 0, 'florence-1504': 0, 'cretace': 3 } },
      { label: 'Explorer des musées et ateliers', scores: { 'paris-1889': 1, 'florence-1504': 3, 'cretace': 0 } },
    ],
  },
]

const explanations = {
  'paris-1889':
    "Vous êtes attiré par l'élégance, la culture urbaine et les grands moments de l'histoire moderne. Paris 1889 est faite pour vous ! Vivez l'effervescence de l'Exposition Universelle, admirez la Tour Eiffel toute neuve et plongez dans le Montmartre des impressionnistes.",
  'cretace':
    "Vous êtes un aventurier dans l'âme, passionné par la nature et les origines du monde. Le Crétacé vous transportera 65 millions d'années en arrière pour une rencontre inoubliable avec les dinosaures dans des paysages à couper le souffle.",
  'florence-1504':
    "Vous êtes un esthète, fasciné par l'art, l'architecture et le génie humain. Florence 1504 vous ouvre les portes de la Renaissance : assistez à la création du David par Michel-Ange et visitez l'atelier de Léonard de Vinci.",
}

export default function Quiz({ onBook }) {
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState(null)

  const handleSelect = (optionIndex) => {
    setSelected(optionIndex)
  }

  const handleNext = () => {
    if (selected === null) return
    const newAnswers = [...answers, selected]
    setAnswers(newAnswers)
    setSelected(null)

    if (current < questions.length - 1) {
      setCurrent(current + 1)
    } else {
      const scores = { 'paris-1889': 0, 'cretace': 0, 'florence-1504': 0 }
      newAnswers.forEach((ansIdx, qIdx) => {
        const option = questions[qIdx].options[ansIdx]
        Object.entries(option.scores).forEach(([dest, score]) => {
          scores[dest] += score
        })
      })
      const winnerId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]
      setResult(destinations.find((d) => d.id === winnerId))
    }
  }

  const handleBack = () => {
    if (current > 0) {
      setCurrent(current - 1)
      setSelected(answers[current - 1])
      setAnswers(answers.slice(0, -1))
    }
  }

  const handleReset = () => {
    setStarted(false)
    setCurrent(0)
    setAnswers([])
    setSelected(null)
    setResult(null)
  }

  return (
    <section id="quiz" className="relative py-24 sm:py-32 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-gold-400 text-sm font-medium tracking-widest uppercase">
            Recommandation personnalisée
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            Trouvez votre <span className="text-gold-400">destination idéale</span>
          </h2>
          <p className="text-dark-300 max-w-xl mx-auto text-lg">
            Répondez à 4 questions et notre algorithme vous recommandera
            l'époque parfaite pour vous.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-dark-700/50 rounded-2xl border border-white/5 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {/* Start Screen */}
            {!started && !result && (
              <motion.div
                key="start"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 sm:p-12 text-center"
              >
                <div className="w-20 h-20 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Compass className="w-10 h-10 text-gold-400" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">
                  Quelle époque est faite pour vous ?
                </h3>
                <p className="text-dark-300 mb-8 max-w-md mx-auto">
                  4 questions rapides pour découvrir la destination temporelle
                  qui correspond à votre personnalité.
                </p>
                <button
                  onClick={() => setStarted(true)}
                  className="px-8 py-4 bg-gold-400 text-dark-900 font-semibold rounded-full text-lg hover:bg-gold-300 transition-all hover:shadow-lg hover:shadow-gold-400/25"
                >
                  Commencer le quiz
                </button>
              </motion.div>
            )}

            {/* Questions */}
            {started && !result && (
              <motion.div
                key={`q-${current}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="p-8 sm:p-12"
              >
                {/* Progress */}
                <div className="flex items-center gap-2 mb-8">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        i <= current ? 'bg-gold-400' : 'bg-dark-500'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-sm text-gold-400 mb-2">
                  Question {current + 1} / {questions.length}
                </p>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-8">
                  {questions[current].question}
                </h3>

                <div className="space-y-3 mb-8">
                  {questions[current].options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-300 ${
                        selected === i
                          ? 'bg-gold-400/10 border-gold-400/50 text-white'
                          : 'bg-dark-600/50 border-white/5 text-dark-200 hover:border-white/20 hover:bg-dark-600'
                      }`}
                    >
                      <span className={`inline-block w-6 h-6 rounded-full border-2 mr-3 align-middle transition-all ${
                        selected === i
                          ? 'border-gold-400 bg-gold-400 shadow-md shadow-gold-400/30'
                          : 'border-dark-400'
                      }`}>
                        {selected === i && (
                          <svg className="w-full h-full text-dark-900 p-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </span>
                      {option.label}
                    </button>
                  ))}
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={handleBack}
                    disabled={current === 0}
                    className="flex items-center gap-1 px-5 py-2.5 text-dark-300 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" /> Retour
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={selected === null}
                    className="flex items-center gap-1 px-6 py-2.5 bg-gold-400 text-dark-900 font-semibold rounded-full hover:bg-gold-300 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {current < questions.length - 1 ? 'Suivant' : 'Voir mon résultat'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Result */}
            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="p-8 sm:p-12"
              >
                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 8, delay: 0.2 }}
                  >
                    <Sparkles className="w-12 h-12 text-gold-400 mx-auto mb-4" />
                  </motion.div>
                  <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-2">
                    Votre destination idéale
                  </p>
                  <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                    {result.name}
                  </h3>
                  <p className="text-gold-400/80 font-medium mt-1">{result.subtitle}</p>
                </div>

                <div className="relative rounded-xl overflow-hidden mb-6 h-48 sm:h-56">
                  <img
                    src={result.image}
                    alt={result.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-dark-700/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-white font-semibold">{result.duration}</span>
                    <span className="text-2xl font-bold text-gold-400">{result.price} €</span>
                  </div>
                </div>

                <p className="text-dark-200 leading-relaxed mb-8">
                  {explanations[result.id]}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => onBook(result)}
                    className="flex-1 py-3 bg-gold-400 text-dark-900 font-semibold rounded-xl hover:bg-gold-300 transition-all text-center"
                  >
                    Réserver {result.name} — {result.price} €
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex items-center justify-center gap-2 py-3 px-5 border border-white/10 text-dark-200 rounded-xl hover:bg-white/5 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" /> Refaire le quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
