# 🚀 Guide de Démarrage Rapide

## Portfolio Next.js - Version 2.0

Bienvenue sur votre nouveau portfolio amélioré ! Ce guide vous aidera à le personnaliser rapidement.

---

## 📝 Personnalisation en 5 Minutes

### 1️⃣ Informations Personnelles (Hero)

**Fichier:** `components/Hero.tsx`

```typescript
// Changez ces lignes :
<h1>Développeur Full Stack</h1>  // Votre titre
<p>Passionné par la création...</p>  // Votre description

// Mettez à jour vos liens :
href="https://github.com/votre-username"
href="https://linkedin.com/in/votre-profil"
href="mailto:votre-email@example.com"
```

### 2️⃣ À Propos de Vous

**Fichier:** `components/About.tsx`

```typescript
// Modifiez votre présentation :
<p className="text-gray-300">
  Je suis un développeur... // Votre bio
</p>

// Ajustez les statistiques :
<AnimatedCounter end={50} suffix="+" />  // Nombre de projets
<AnimatedCounter end={5} suffix="+" />   // Années d'expérience
```

### 3️⃣ Vos Compétences

**Fichier:** `components/Skills.tsx`

```typescript
// Ajoutez/modifiez vos compétences :
{
  title: "Frontend",
  skills: [
    { name: "React", icon: FaReact, level: 90 },
    // Ajoutez les vôtres...
  ]
}
```

### 4️⃣ Votre Expérience

**Fichier:** `components/Experience.tsx`

```typescript
const experiences = [
  {
    title: "Votre poste",
    company: "Votre entreprise",
    period: "2022 - Présent",
    description: [
      "Votre réalisation 1",
      "Votre réalisation 2",
    ],
    technologies: ["React", "Node.js"],
  },
  // Ajoutez vos autres expériences...
];
```

### 5️⃣ Vos Projets

**Fichier:** `components/Projects.tsx`

```typescript
const projects = [
  {
    title: "Nom de votre projet",
    description: "Description du projet",
    tech: ["React", "Next.js"],
    image: "🚀",  // Remplacez par une vraie image
    github: "https://github.com/vous/projet",
    demo: "https://projet.com",
  },
  // Ajoutez vos projets...
];
```

### 6️⃣ Informations de Contact

**Fichier:** `components/Contact.tsx`

```typescript
// Changez vos coordonnées :
{
  icon: FaEnvelope,
  title: "Email",
  value: "votre-email@example.com",
  link: "mailto:votre-email@example.com",
},
{
  icon: FaPhone,
  title: "Téléphone",
  value: "+33 X XX XX XX XX",
  link: "tel:+33XXXXXXXXX",
},
```

---

## 🎨 Personnaliser les Couleurs

**Fichier:** `tailwind.config.ts`

```typescript
colors: {
  primary: "#3b82f6",    // Couleur principale (bleu)
  secondary: "#8b5cf6",  // Couleur secondaire (violet)
  dark: "#0f172a",       // Fond sombre
  light: "#f1f5f9",      // Fond clair
}
```

**Suggestions de palettes :**
- 🔵 **Bleu Tech:** primary: "#2563eb", secondary: "#3b82f6"
- 🟣 **Violet Modern:** primary: "#7c3aed", secondary: "#a855f7"
- 🟢 **Vert Fresh:** primary: "#10b981", secondary: "#34d399"
- 🔴 **Rouge Passion:** primary: "#ef4444", secondary: "#f87171"

---

## 📸 Ajouter Vos Images

### Photos de Profil

1. Ajoutez votre photo dans `/public/images/`
2. Dans `components/About.tsx`, remplacez :

```typescript
<div className="text-9xl">👨‍💻</div>  // Emoji actuel

// Par :
<Image 
  src="/images/votre-photo.jpg" 
  alt="Votre nom"
  width={400}
  height={400}
  className="rounded-2xl"
/>
```

### Captures d'écran de Projets

1. Ajoutez vos captures dans `/public/projects/`
2. Dans `components/Projects.tsx` :

```typescript
image: "🚀",  // Emoji actuel

// Par :
image: "/projects/nom-projet.png",
```

---

## ✉️ Connecter le Formulaire de Contact

### Option 1 : EmailJS (Gratuit)

1. Créez un compte sur [emailjs.com](https://www.emailjs.com/)
2. Installez le package :
```bash
npm install @emailjs/browser
```

3. Dans `components/Contact.tsx` :
```typescript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateForm()) return;
  
  setIsSubmitting(true);
  
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formData,
      'YOUR_PUBLIC_KEY'
    );
    alert("✅ Message envoyé !");
  } catch (error) {
    alert("❌ Erreur lors de l'envoi");
  } finally {
    setIsSubmitting(false);
  }
};
```

### Option 2 : Formspree (Plus simple)

1. Créez un formulaire sur [formspree.io](https://formspree.io/)
2. Modifiez la balise `<form>` :

```typescript
<form
  action="https://formspree.io/f/YOUR_FORM_ID"
  method="POST"
  onSubmit={handleSubmit}
>
```

---

## 🌐 Déployer Votre Portfolio

### Sur Vercel (Recommandé - Gratuit)

1. **Push sur GitHub :**
```bash
git init
git add .
git commit -m "Mon portfolio amélioré"
git remote add origin https://github.com/vous/portfolio.git
git push -u origin main
```

2. **Déployer sur Vercel :**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez sur "Import Project"
   - Sélectionnez votre repo GitHub
   - Cliquez sur "Deploy"
   - ✅ Votre site est en ligne !

### Sur Netlify

```bash
# Build le projet
npm run build

# Déployez le dossier .next sur Netlify
```

---

## 🎯 Fonctionnalités Interactives

### Toggle Thème
- **Position :** Bouton flottant en bas à droite
- **Fonction :** Bascule entre thème clair et sombre
- **Sauvegarde :** Préférence enregistrée dans localStorage

### Bouton Scroll to Top
- **Position :** En bas à gauche
- **Apparition :** Après 300px de scroll
- **Fonction :** Retour en haut de page fluide

### Barre de Progression
- **Position :** En haut de la page
- **Fonction :** Indique la progression du scroll
- **Style :** Gradient animé

### Curseur Personnalisé (Desktop uniquement)
- **Double curseur :** Point et cercle
- **Effet :** Agrandissement au survol
- **Mode :** mix-blend-difference

---

## 🔧 Commandes Utiles

```bash
# Développement
npm run dev              # Lance le serveur (port 3000)

# Production
npm run build           # Build pour production
npm start               # Lance le serveur de production

# Qualité
npm run lint            # Vérifie le code
```

---

## 📊 Analytics (Optionnel)

### Google Analytics

1. Créez une propriété sur [analytics.google.com](https://analytics.google.com)
2. Installez le package :
```bash
npm install @next/third-parties
```

3. Dans `app/layout.tsx` :
```typescript
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

---

## 🆘 Problèmes Courants

### Port 3000 déjà utilisé
```bash
# Le serveur utilise automatiquement le port 3001
# Ou tuez le processus sur le port 3000 :
lsof -ti:3000 | xargs kill -9
```

### Erreur de compilation
```bash
# Supprimez node_modules et .next, puis réinstallez :
rm -rf node_modules .next
npm install
npm run dev
```

### Thème ne change pas
- Vérifiez que le `ThemeProvider` entoure bien votre app dans `layout.tsx`
- Videz le cache du navigateur (Cmd+Shift+R sur Mac)

---

## 📚 Ressources Utiles

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)

---

## 💬 Support

Si vous avez des questions ou rencontrez des problèmes :

1. Consultez le [README.md](./README.md)
2. Vérifiez le [CHANGELOG.md](./CHANGELOG.md)
3. Recherchez dans la documentation Next.js

---

**Bon développement ! 🚀**

