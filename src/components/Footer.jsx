import { Clock, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="bg-dark-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <Clock className="w-7 h-7 text-gold-400" />
              <span className="font-serif text-xl font-bold text-white">
                Time<span className="text-gold-400">Travel</span>
              </span>
            </a>
            <p className="text-dark-300 text-sm leading-relaxed">
              La première agence de voyage temporel de luxe. Explorez le passé,
              vivez l'extraordinaire.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Destinations</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#destinations" className="text-dark-300 hover:text-gold-400 transition-colors">
                  Paris 1889
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-dark-300 hover:text-gold-400 transition-colors">
                  Crétacé -65M
                </a>
              </li>
              <li>
                <a href="#destinations" className="text-dark-300 hover:text-gold-400 transition-colors">
                  Florence 1504
                </a>
              </li>
            </ul>
          </div>

          {/* Agence */}
          <div>
            <h4 className="text-white font-semibold mb-4">L'Agence</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-dark-300 hover:text-gold-400 transition-colors">
                  À propos
                </a>
              </li>
              <li>
                <a href="#" className="text-dark-300 hover:text-gold-400 transition-colors">
                  Nos guides
                </a>
              </li>
              <li>
                <a href="#" className="text-dark-300 hover:text-gold-400 transition-colors">
                  Sécurité
                </a>
              </li>
              <li>
                <a href="#" className="text-dark-300 hover:text-gold-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-dark-300">
                <Mail className="w-4 h-4 text-gold-400" />
                contact@timetravel.agency
              </li>
              <li className="flex items-center gap-2 text-dark-300">
                <Phone className="w-4 h-4 text-gold-400" />
                +33 1 23 45 67 89
              </li>
              <li className="flex items-center gap-2 text-dark-300">
                <MapPin className="w-4 h-4 text-gold-400" />
                42 rue du Temps, Paris
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-400">
            &copy; {new Date().getFullYear()} TimeTravel Agency. Tous droits réservés.
          </p>
          <p className="text-xs text-dark-500">
            Projet pédagogique — M1/M2 Digital & IA
          </p>
        </div>
      </div>
    </footer>
  )
}
