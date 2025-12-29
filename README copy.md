# Portfolio Personnel - Next.js

Un site portfolio moderne et responsive en one-page, développé avec Next.js, TypeScript, et Tailwind CSS.

## 🚀 Fonctionnalités

### Design & Interface
- ✨ Design moderne et professionnel avec effets glassmorphism
- 📱 Entièrement responsive (mobile, tablette, desktop)
- 🎨 Animations fluides et sophistiquées avec Framer Motion
- 🌓 **Thème clair/sombre** avec toggle interactif
- 🎯 Navigation smooth scroll avec indicateur de progression
- 🖱️ Curseur personnalisé animé (desktop)
- ⬆️ Bouton "Scroll to top" animé

### Sections
- 🏠 **Hero** - Présentation avec particules animées et gradients
- 👤 **À propos** - Présentation avec statistiques animées
- 💻 **Compétences** - Grille de compétences avec barres de progression
- 💼 **Expérience** - Timeline professionnelle interactive
- 📂 **Projets** - Galerie de projets avec détails et liens
- 📧 **Contact** - Formulaire avec validation en temps réel
- 📱 **Footer** - Pied de page avec navigation et réseaux sociaux

### Fonctionnalités Avancées
- ⚡ Performance optimisée avec Next.js 14
- 📊 Compteurs animés pour les statistiques
- ✅ Validation de formulaire en temps réel
- 🎭 Effets de particules interactifs
- 🌈 Gradients animés et effets visuels
- 📈 Barre de progression de scroll
- 🔄 Transitions et animations micro-interactions

## 🛠️ Technologies utilisées

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons

## 📦 Installation

1. Installez les dépendances :
```bash
npm install
```

2. Lancez le serveur de développement :
```bash
npm run dev
```

3. Ouvrez votre navigateur à l'adresse [http://localhost:3000](http://localhost:3000)

## 🎨 Personnalisation

### Modifier vos informations personnelles

1. **Section Hero** (`components/Hero.tsx`) :
   - Changez votre titre et description
   - Mettez à jour vos liens sociaux (GitHub, LinkedIn, Email)
   - Personnalisez les boutons d'action

2. **Section À propos** (`components/About.tsx`) :
   - Modifiez votre présentation
   - Ajustez les statistiques animées (compteurs)
   - Changez l'emoji ou ajoutez votre photo

3. **Section Compétences** (`components/Skills.tsx`) :
   - Ajoutez ou supprimez des compétences
   - Modifiez les niveaux de maîtrise (0-100%)
   - Changez les catégories et icônes

4. **Section Expérience** (`components/Experience.tsx`) :
   - Ajoutez vos expériences professionnelles
   - Modifiez les descriptions et technologies
   - Adaptez la timeline à votre parcours

5. **Section Projets** (`components/Projects.tsx`) :
   - Ajoutez vos propres projets
   - Mettez à jour les liens GitHub et demo
   - Remplacez les emojis par de vraies images

6. **Section Contact** (`components/Contact.tsx`) :
   - Changez vos coordonnées (email, téléphone, localisation)
   - Personnalisez le message de disponibilité
   - Connectez le formulaire à un service email (EmailJS, etc.)

### Modifier les couleurs

Éditez `tailwind.config.ts` pour changer les couleurs primaire et secondaire :

```typescript
colors: {
  primary: "#3b82f6",    // Bleu
  secondary: "#8b5cf6",  // Violet
  dark: "#0f172a",       // Fond sombre
  light: "#f1f5f9",      // Clair
}
```

## 📁 Structure du projet

```
portefolio/
├── app/
│   ├── layout.tsx           # Layout principal avec ThemeProvider
│   ├── page.tsx             # Page d'accueil avec tous les composants
│   └── globals.css          # Styles globaux et thème
├── components/
│   ├── Header.tsx           # En-tête avec navigation sticky
│   ├── Hero.tsx             # Section héro avec particules
│   ├── About.tsx            # Section à propos avec stats animées
│   ├── Skills.tsx           # Section compétences avec progressions
│   ├── Experience.tsx       # Timeline d'expérience professionnelle
│   ├── Projects.tsx         # Galerie de projets
│   ├── Contact.tsx          # Formulaire avec validation
│   ├── Footer.tsx           # Pied de page
│   ├── ThemeToggle.tsx      # Bouton toggle thème
│   ├── ScrollToTop.tsx      # Bouton retour en haut
│   ├── ScrollProgress.tsx   # Barre de progression
│   ├── AnimatedCounter.tsx  # Compteur animé
│   ├── ParticlesBackground.tsx # Effet de particules
│   └── Cursor.tsx           # Curseur personnalisé
├── contexts/
│   └── ThemeContext.tsx     # Contexte de gestion du thème
├── public/                  # Fichiers statiques
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🚀 Déploiement

### Vercel (Recommandé)

1. Poussez votre code sur GitHub
2. Importez le projet sur [Vercel](https://vercel.com)
3. Déployez en un clic !

### Netlify

1. Construisez le projet :
```bash
npm run build
```

2. Déployez le dossier `.next` sur Netlify

## 📝 Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Construit l'application pour la production
- `npm start` - Démarre le serveur de production
- `npm run lint` - Vérifie le code avec ESLint

## 💡 Conseils & Améliorations possibles

### Images
- Remplacez les emojis des projets par de vraies captures d'écran
- Ajoutez votre photo professionnelle dans la section À propos
- Optimisez les images avec Next.js Image component

### Intégrations
- **Formulaire de contact** : Intégrez EmailJS ou SendGrid
- **Analytics** : Ajoutez Google Analytics ou Plausible
- **CMS** : Connectez à Contentful ou Sanity pour gérer le contenu
- **Blog** : Ajoutez une section blog avec MDX

### Fonctionnalités avancées
- Ajoutez un mode offline avec PWA
- Intégrez des animations scroll-triggered plus complexes
- Ajoutez un système de multilangue (i18n)
- Créez des transitions de page avec App Router
- Ajoutez des easter eggs interactifs

### Performance
- Utilisez next/image pour toutes les images
- Implémentez le lazy loading pour les sections
- Activez la compression et minification
- Ajoutez un Service Worker pour le cache

## 📄 Licence

Ce projet est open source et disponible sous la licence MIT.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou un pull request.

---

Fait avec ❤️ et Next.js

