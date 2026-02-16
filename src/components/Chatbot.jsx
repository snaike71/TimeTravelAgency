import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react'

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe.
Ton rôle : conseiller les clients sur les meilleures destinations temporelles.

Ton ton :
- Professionnel mais chaleureux
- Passionné d'histoire
- Toujours enthousiaste sans être trop familier
- Expertise en voyage temporel (fictif mais crédible)

Tu connais parfaitement ces 3 destinations :

1. **Paris 1889** (Belle Époque) — 12 500 € pour 7 jours
   - Inauguration de la Tour Eiffel
   - Exposition Universelle de 1889
   - Montmartre et les impressionnistes
   - Gastronomie de la Belle Époque
   - Spectacles au Moulin Rouge

2. **Crétacé -65 millions d'années** (L'Ère des Dinosaures) — 18 900 € pour 5 jours
   - Observation de dinosaures vivants (T-Rex, Tricératops, Ptéranodons)
   - Forêts préhistoriques luxuriantes
   - Safari temporel guidé avec campement sécurisé high-tech

3. **Florence 1504** (Renaissance Italienne) — 14 200 € pour 6 jours
   - Michel-Ange sculptant le David
   - Atelier de Léonard de Vinci
   - Palais des Médicis
   - Cathédrale Santa Maria del Fiore

Informations générales :
- Tous les voyages incluent : transport temporel, hébergement d'époque, guide expert, assurance retour
- Sécurité : technologie certifiée, protocoles stricts, taux de retour 100%
- Réduction de 10% pour les premières réservations
- Paiement en 3 fois sans frais possible

Réponds toujours en français. Sois concis (2-4 phrases max par réponse).
Si on te pose des questions hors sujet, ramène poliment la conversation vers les voyages temporels.`

const FAQ_RESPONSES = {
  bonjour: "Bonjour et bienvenue chez TimeTravel Agency ! Je suis ravi de vous accueillir. Quelle époque vous fait rêver ? Nous proposons Paris 1889, le Crétacé ou Florence 1504.",
  prix: "Nos tarifs varient selon la destination : Paris 1889 à 12 500 €, Florence 1504 à 14 200 €, et le Crétacé à 18 900 €. Tous les voyages incluent le transport temporel, l'hébergement et un guide expert. Profitez de -10% sur votre première réservation !",
  sécurité: "Votre sécurité est notre priorité absolue ! Notre technologie est certifiée et nos protocoles sont stricts. Nous avons un taux de retour de 100% — chaque voyageur revient sain et sauf. Nos capsules temporelles de dernière génération sont régulièrement inspectées.",
  paris: "Paris 1889 est une expérience magique ! Vous assisterez à l'inauguration de la Tour Eiffel, visiterez l'Exposition Universelle, et flânerez dans le Montmartre des impressionnistes. 7 jours de pure Belle Époque pour 12 500 €.",
  dinosaure: "Le Crétacé est notre destination la plus aventureuse ! Imaginez observer des T-Rex et des Tricératops dans leur habitat naturel, depuis notre campement sécurisé high-tech. 5 jours d'aventure préhistorique pour 18 900 €.",
  florence: "Florence 1504 est un rêve pour les amateurs d'art ! Vous pourrez voir Michel-Ange sculpter le David, visiter l'atelier de Léonard de Vinci et explorer les palais des Médicis. 6 jours de Renaissance pour 14 200 €.",
  réservation: "Pour réserver, rien de plus simple ! Choisissez votre destination dans notre galerie et cliquez sur 'Réserver'. Vous bénéficiez de -10% sur votre première réservation et du paiement en 3 fois sans frais.",
  default: "C'est une excellente question ! En tant que spécialiste du voyage temporel, je vous recommande de découvrir nos trois destinations uniques : Paris 1889 pour la culture, le Crétacé pour l'aventure, ou Florence 1504 pour l'art. Laquelle vous intéresse ?"
}

function getLocalResponse(message) {
  const lower = message.toLowerCase()
  if (lower.includes('bonjour') || lower.includes('salut') || lower.includes('hello') || lower.includes('hey'))
    return FAQ_RESPONSES.bonjour
  if (lower.includes('prix') || lower.includes('coût') || lower.includes('tarif') || lower.includes('combien') || lower.includes('cher'))
    return FAQ_RESPONSES.prix
  if (lower.includes('sécur') || lower.includes('danger') || lower.includes('risque') || lower.includes('sûr'))
    return FAQ_RESPONSES.sécurité
  if (lower.includes('paris') || lower.includes('1889') || lower.includes('eiffel') || lower.includes('belle époque'))
    return FAQ_RESPONSES.paris
  if (lower.includes('dinosaure') || lower.includes('crétacé') || lower.includes('préhist') || lower.includes('t-rex'))
    return FAQ_RESPONSES.dinosaure
  if (lower.includes('florence') || lower.includes('1504') || lower.includes('renaissance') || lower.includes('michel-ange') || lower.includes('vinci'))
    return FAQ_RESPONSES.florence
  if (lower.includes('réserv') || lower.includes('book') || lower.includes('commander'))
    return FAQ_RESPONSES.réservation
  return null
}

async function fetchMistralResponse(messages) {
  const apiKey = localStorage.getItem('mistral_api_key')
  if (!apiKey) return null

  try {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 300,
        temperature: 0.7,
      }),
    })
    const data = await response.json()
    return data.choices?.[0]?.message?.content || null
  } catch {
    return null
  }
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Bienvenue chez TimeTravel Agency ! Je suis votre assistant de voyage temporel. Comment puis-je vous aider à planifier votre prochaine aventure à travers le temps ?",
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apiKey, setApiKey] = useState(localStorage.getItem('mistral_api_key') || '')
  const [showSettings, setShowSettings] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    const allMessages = [
      ...messages.map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: userMessage },
    ]

    let response = null
    if (apiKey) {
      response = await fetchMistralResponse(allMessages)
    }
    if (!response) {
      response = getLocalResponse(userMessage) || FAQ_RESPONSES.default
      await new Promise((resolve) => setTimeout(resolve, 600))
    }

    setMessages((prev) => [...prev, { role: 'assistant', content: response }])
    setIsLoading(false)
  }

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gold-400 rounded-full flex items-center justify-center shadow-xl shadow-gold-400/30 hover:bg-gold-300 transition-colors"
          >
            <MessageCircle className="w-7 h-7 text-dark-900" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[550px] max-h-[calc(100vh-4rem)] bg-dark-800 rounded-2xl shadow-2xl border border-white/10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-dark-700 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold-400/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">Agent TimeTravel</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                    <span className="text-xs text-dark-300">En ligne</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-dark-300 hover:text-white transition-colors text-xs px-2 py-1 rounded border border-white/10"
                >
                  API
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-dark-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* API Key Settings */}
            {showSettings && (
              <div className="px-4 py-3 bg-dark-700/50 border-b border-white/5">
                <p className="text-xs text-dark-300 mb-2">
                  Clé API Mistral (optionnel — sinon, réponses prédéfinies) :
                </p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="sk-..."
                    className="flex-1 text-xs px-3 py-1.5 bg-dark-800 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold-400/50"
                  />
                  <button
                    onClick={() => {
                      localStorage.setItem('mistral_api_key', apiKey)
                      setShowSettings(false)
                    }}
                    className="text-xs px-3 py-1.5 bg-gold-400 text-dark-900 font-medium rounded-lg"
                  >
                    OK
                  </button>
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 ${
                    msg.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      msg.role === 'user'
                        ? 'bg-blue-500/20'
                        : 'bg-gold-400/20'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <User className="w-3.5 h-3.5 text-blue-400" />
                    ) : (
                      <Bot className="w-3.5 h-3.5 text-gold-400" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-blue-500/20 text-white rounded-tr-md'
                        : 'bg-dark-700 text-dark-100 rounded-tl-md border border-white/5'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gold-400/20 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-gold-400" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-tl-md bg-dark-700 border border-white/5">
                    <Loader2 className="w-4 h-4 text-gold-400 animate-spin" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-dark-700 border-t border-white/5">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Posez-moi vos questions sur les voyages temporels..."
                  className="flex-1 px-4 py-3 bg-dark-800 border border-white/10 rounded-xl text-white text-sm placeholder:text-dark-400 focus:outline-none focus:border-gold-400/50 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="p-3 bg-gold-400 rounded-xl text-dark-900 hover:bg-gold-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
