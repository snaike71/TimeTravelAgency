# TimeTravel Agency — Webapp Interactive

Webapp interactive pour une agence de voyage temporel fictive de luxe, créée avec IA générative dans le cadre d'un projet pédagogique M1/M2 Digital & IA.

## Stack Technique

- **React 19** + **Vite 7** — Framework & bundler
- **Tailwind CSS 4** — Styling utilitaire
- **Framer Motion** — Animations fluides
- **Lucide React** — Icônes
- **Mistral AI API** — Chatbot conversationnel (optionnel, fonctionne aussi en mode local)

## Features

### Page d'accueil
- Hero section immersive avec vidéo de fond (teaser)
- Présentation de l'agence et statistiques
- Call-to-action vers les destinations
- Navigation fixe avec effet au scroll

### Galerie des destinations
- **Paris 1889** — Belle Époque, Tour Eiffel, Exposition Universelle
- **Crétacé -65M** — L'ère des dinosaures, safari préhistorique
- **Florence 1504** — Renaissance italienne, Michel-Ange, Léonard de Vinci
- Cards interactives avec hover effects et vidéo de destination
- Modal détaillée avec vidéo, description et points forts

### Agent conversationnel (Chatbot)
- Widget flottant en bas à droite
- Personnalité définie : assistant professionnel et chaleureux
- Réponses FAQ prédéfinies (fonctionne sans API)
- Support API Mistral pour réponses IA avancées (clé configurable dans le widget)
- Conseils sur les destinations, prix, sécurité

### Formulaire de réservation
- Processus en 3 étapes (destination → infos → confirmation)
- Sélection de destination, date, nombre de voyageurs
- Validation automatisée
- Confirmation visuelle animée

### Animations
- Fade-in progressif des sections au scroll (Framer Motion)
- Hover effects sur les cards de destinations (scale, border glow)
- Animation du scroll indicator
- Transitions fluides des modals et du chatbot
- Micro-interactions sur les boutons

### Design
- Dark mode premium avec accents dorés
- Responsive (mobile-first)
- Typographie : Inter (sans-serif) + Playfair Display (serif)
- Scrollbar personnalisée

## IA Utilisées

- **Code** : Cursor (Claude)
- **Chatbot** : Mistral Small via API (+ fallback local)
- **Visuels** : Assets générés lors du premier projet TimeTravel Agency (images IA + vidéos)

## Installation

```bash
# Cloner le repo
git clone <repo-url>
cd webapp

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour la production
npm run build
```

## Configuration du Chatbot IA

Le chatbot fonctionne en deux modes :

1. **Mode local** (par défaut) : Réponses prédéfinies basées sur des mots-clés
2. **Mode Mistral AI** : Cliquer sur "API" dans le chatbot et entrer une clé API Mistral

Pour obtenir une clé API Mistral gratuite : [console.mistral.ai](https://console.mistral.ai)

## Déploiement

```bash
npm run build
# Le dossier dist/ est prêt à être déployé sur Vercel, Netlify, etc.
```

### Vercel (recommandé)
```bash
npm install -g vercel
vercel
```

### Netlify
Drag & drop du dossier `dist/` sur [app.netlify.com](https://app.netlify.com)

## Structure du projet

```
webapp/
├── public/
│   └── assets/
│       ├── images/         # Images des 3 destinations
│       └── videos/         # Vidéos des destinations + teaser
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation fixe
│   │   ├── Hero.jsx        # Section hero avec vidéo
│   │   ├── Destinations.jsx # Galerie des destinations
│   │   ├── DestinationCard.jsx # Card interactive
│   │   ├── About.jsx       # Section à propos
│   │   ├── Chatbot.jsx     # Agent conversationnel IA
│   │   ├── BookingForm.jsx # Formulaire de réservation
│   │   └── Footer.jsx      # Pied de page
│   ├── data/
│   │   └── destinations.js # Données des 3 destinations
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css           # Tailwind + thème custom
├── index.html
├── vite.config.js
└── package.json
```

## Crédits

- **Assets visuels** : Générés avec des outils d'IA générative (Midjourney, Runway) lors du TP1
- **API Chatbot** : [Mistral AI](https://mistral.ai) — modèle mistral-small
- **Icônes** : [Lucide](https://lucide.dev)
- **Polices** : [Google Fonts](https://fonts.google.com) — Inter, Playfair Display

## Licence

Projet pédagogique — M1/M2 Digital & IA — Ynov
