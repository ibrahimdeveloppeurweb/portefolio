# 👤 Portfolio de Cisse Ibrahim

## ✅ Personnalisations Appliquées

Votre portfolio a été personnalisé avec vos informations :

### 🏷️ Nom et Identité

- **Nom complet :** Cisse Ibrahim
- **Logo :** CI. (vos initiales)
- **Titre :** Développeur Full Stack
- **Email :** cisse.ibrahim@example.com

### 📍 Où votre nom apparaît

1. **Section Hero (Accueil)**
   - Titre principal : "Cisse Ibrahim"
   - Sous-titre : "Développeur Full Stack"

2. **Header (Navigation)**
   - Logo : "CI." (vos initiales en bleu)

3. **Section À propos**
   - "Cisse Ibrahim - Développeur passionné"
   - Présentation personnalisée

4. **Footer**
   - "Cisse Ibrahim" dans l'en-tête
   - Copyright : "© 2025 Cisse Ibrahim"

5. **Metadata (SEO)**
   - Title : "Cisse Ibrahim - Développeur Full Stack"
   - Description optimisée pour les moteurs de recherche

6. **Contact**
   - Email : cisse.ibrahim@example.com

---

## 📧 Prochaines Étapes de Personnalisation

### 1. Mettre à jour votre vrai email

**Fichiers à modifier :**
- `components/Contact.tsx` (ligne avec l'email)
- `components/Hero.tsx` (lien email dans les réseaux sociaux)

Remplacez `cisse.ibrahim@example.com` par votre vraie adresse email.

### 2. Ajouter vos liens de réseaux sociaux

**Fichier :** `components/Hero.tsx` et `components/Footer.tsx`

```typescript
// Remplacez ces liens :
href="https://github.com/votre-username"        // Votre GitHub
href="https://linkedin.com/in/votre-profil"     // Votre LinkedIn
href="https://twitter.com/votre-username"       // Votre Twitter
```

### 3. Mettre à jour votre téléphone et localisation

**Fichier :** `components/Contact.tsx`

```typescript
{
  icon: FaPhone,
  title: "Téléphone",
  value: "+33 X XX XX XX XX",  // Votre numéro
  link: "tel:+33XXXXXXXXX",
},
{
  icon: FaMapMarkerAlt,
  title: "Localisation",
  value: "Votre ville, France",  // Votre localisation
},
```

### 4. Personnaliser votre bio

**Fichier :** `components/About.tsx`

Modifiez les paragraphes de présentation pour raconter votre histoire unique.

### 5. Ajouter vos vraies expériences

**Fichier :** `components/Experience.tsx`

Remplacez les exemples par vos vraies expériences professionnelles.

### 6. Ajouter vos vrais projets

**Fichier :** `components/Projects.tsx`

Remplacez les projets exemples par vos réalisations personnelles.

---

## 🎨 Suggestions de Couleurs pour Votre Marque

Vous pouvez choisir des couleurs qui vous représentent mieux :

**Fichier :** `tailwind.config.ts`

```typescript
// Option 1 : Bleu professionnel (actuel)
primary: "#3b82f6"
secondary: "#8b5cf6"

// Option 2 : Vert moderne
primary: "#10b981"
secondary: "#34d399"

// Option 3 : Orange dynamique
primary: "#f59e0b"
secondary: "#fb923c"

// Option 4 : Rouge passionné
primary: "#ef4444"
secondary: "#f87171"
```

---

## 📸 Ajouter Votre Photo

1. Ajoutez votre photo dans `/public/images/profile.jpg`

2. Modifiez `components/About.tsx` :

```typescript
// Remplacez l'emoji
<div className="text-9xl">👨‍💻</div>

// Par votre photo
<img 
  src="/images/profile.jpg" 
  alt="Cisse Ibrahim"
  className="w-full h-full object-cover rounded-2xl"
/>
```

---

## 🌐 Domaine Personnalisé

Quand vous déploierez sur Vercel, vous pourrez ajouter un domaine personnalisé :

- `cisseibrahim.com`
- `ibrahim-cisse.dev`
- `portfolio-ibrahim.fr`

Vercel vous guidera dans la configuration DNS.

---

## ✨ Votre Portfolio est Prêt !

Votre site personnalisé est accessible sur :
**http://localhost:3001**

Toutes les sections affichent maintenant **Cisse Ibrahim** comme développeur principal.

**Bonnes pratiques avant le déploiement :**
1. ✅ Remplacez l'email exemple par votre vrai email
2. ✅ Ajoutez vos vrais liens de réseaux sociaux
3. ✅ Mettez vos vraies expériences et projets
4. ✅ Ajoutez votre photo professionnelle
5. ✅ Testez le formulaire de contact
6. ✅ Vérifiez que tous les liens fonctionnent

---

**Votre portfolio professionnel est prêt à impressionner ! 🚀**

