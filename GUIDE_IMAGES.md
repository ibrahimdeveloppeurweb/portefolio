# 📸 Guide : Ajouter Vos Images de Projets

## ✅ Configuration Terminée

Votre portfolio est maintenant configuré pour utiliser des **vraies images** au lieu d'emojis !

---

## 📁 Structure des Fichiers

```
portefolio/
└── public/
    └── projects/
        ├── pharma-alerte.png      ← Ajoutez votre image ici
        ├── yacolis.png            ← Ajoutez votre image ici
        ├── alerte-ageroute.png    ← Ajoutez votre image ici
        ├── pptua.png              ← Ajoutez votre image ici
        ├── sogedi.png             ← Ajoutez votre image ici
        └── zenapi.png             ← Ajoutez votre image ici
```

---

## 🎯 Comment Ajouter Vos Images

### Étape 1 : Prendre des Captures d'Écran

Pour chaque projet, prenez une capture d'écran qui montre :
- ✅ L'interface principale
- ✅ Les fonctionnalités clés
- ✅ Un design professionnel

**Astuces :**
- Utilisez la résolution maximale de votre écran
- Fermez les éléments inutiles (notifications, etc.)
- Capturez une partie représentative de l'app

### Étape 2 : Préparer les Images

**Formats acceptés :**
- PNG (recommandé pour la qualité)
- JPG/JPEG (pour un poids plus léger)
- WEBP (optimal)

**Dimensions recommandées :**
- **Largeur :** 800px minimum
- **Hauteur :** 600px minimum
- **Ratio :** 4:3 ou 16:9

**Optimiser le poids :**
- Taille cible : < 500KB par image
- Utilisez des outils comme [TinyPNG](https://tinypng.com/) pour compresser

### Étape 3 : Renommer les Fichiers

Renommez vos captures exactement comme suit :

1. **pharma-alerte.png** → Pharma Alerte
2. **yacolis.png** → Yacolis
3. **alerte-ageroute.png** → Alerte Ageroute
4. **pptua.png** → PPTUA
5. **sogedi.png** → Sogedi
6. **zenapi.png** → Zenapi

⚠️ **Important :** Respectez exactement ces noms (minuscules, tirets)

### Étape 4 : Copier dans le Dossier

```bash
# Méthode 1 : Depuis le Finder (Mac)
1. Ouvrez le dossier : /Users/ibrahim/Documents/mondossier/portefolio/public/projects/
2. Glissez-déposez vos images dans ce dossier

# Méthode 2 : Depuis le Terminal
cp ~/Downloads/pharma-alerte.png /Users/ibrahim/Documents/mondossier/portefolio/public/projects/
cp ~/Downloads/yacolis.png /Users/ibrahim/Documents/mondossier/portefolio/public/projects/
# ... etc pour chaque image
```

---

## 🎨 Exemple de Bonne Capture

### ✅ Bon Exemple
- Interface claire et lisible
- Texte bien visible
- Couleurs professionnelles
- Pas de données sensibles
- Bonne résolution

### ❌ À Éviter
- Image floue ou pixelisée
- Données personnelles/confidentielles visibles
- Interface cassée ou en erreur
- Trop petite (< 500px)
- Arrière-plan désordonné

---

## 🔄 Système de Fallback

**Pas d'image disponible ?** Pas de problème !

Si une image n'est pas encore ajoutée, le système affichera automatiquement l'emoji correspondant en attendant.

Vous pouvez donc :
1. Ajouter les images progressivement
2. Tester le portfolio même sans toutes les images
3. Remplacer les images quand vous voulez

---

## 🛠️ Commandes Utiles

### Vérifier que vos images sont bien placées

```bash
ls -lh /Users/ibrahim/Documents/mondossier/portefolio/public/projects/
```

### Voir le poids de vos images

```bash
du -sh /Users/ibrahim/Documents/mondossier/portefolio/public/projects/*
```

---

## 📊 Optimisation des Images (Optionnel)

### Avec ImageMagick (si installé)

```bash
# Redimensionner à 800px de largeur
convert input.png -resize 800x output.png

# Compresser une image PNG
convert input.png -quality 85 output.png

# Convertir en WebP (format optimisé)
convert input.png -quality 85 output.webp
```

### Outils en Ligne (Recommandés)

1. **[TinyPNG](https://tinypng.com/)** - Compression PNG/JPG
2. **[Squoosh](https://squoosh.app/)** - Outil Google pour optimiser
3. **[Compressor.io](https://compressor.io/)** - Compression sans perte

---

## ✨ Résultat

Une fois vos images ajoutées :

1. Le portfolio affichera automatiquement vos vraies captures
2. Les images se redimensionneront automatiquement
3. Effet zoom au survol
4. Chargement optimisé avec Next.js Image

---

## 🎉 Exemple de Résultat Final

```
[Image Pharma Alerte]    [Image Yacolis]    [Image Ageroute]
     💊 → 🖼️                📦 → 🖼️              🚨 → 🖼️

[Image PPTUA]            [Image Sogedi]     [Image Zenapi]
     🏢 → 🖼️                📄 → 🖼️              🔌 → 🖼️
```

---

## 📞 Besoin d'Aide ?

Si vous avez des questions sur :
- La taille des images
- Le format à utiliser
- L'optimisation

Consultez le README du projet ou testez simplement en ajoutant une image !

---

**Bonne création de portfolio ! 🚀**

