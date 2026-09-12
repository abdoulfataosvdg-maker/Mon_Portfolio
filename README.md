# Portfolio Professionnel - Abdoul Fatao Savadogo

Portfolio personnel professionnel développé avec **React**, **Tailwind CSS** et **Vite**. 
Conçu pour être entièrement statique, sans backend, et directement déployable sur **Vercel**.

---

## 🚀 Démarrage rapide

### 1. Installation des dépendances
```bash
npm install
```

### 2. Lancement en développement local
```bash
npm run dev
```
L'application sera accessible sur `http://localhost:5173`.

### 3. Compilation pour la production
```bash
npm run build
```
Les fichiers statiques optimisés seront générés dans le dossier `dist/`.

---

## 📸 Personnaliser votre photo de profil

Vous pouvez changer votre photo de profil à tout moment très simplement :
1. Prenez votre photo (idéalement au format carré ou portrait).
2. Nommez-la **`profile.jpg`** et déposez-la directement dans le dossier **`public/`** (à côté de `cv.pdf`).
3. Elle s'affichera automatiquement sur le portfolio dans le cadre moderne du Hero !
*(Tant que vous n'avez pas mis de photo `profile.jpg`, un avatar stylisé par défaut avec vos initiales AFS est affiché sans erreur).*

---

## 💡 Faire évoluer vos compétences au fil de votre apprentissage

La section Compétences est 100% modulaire et évolutive. Pour ajouter une nouvelle technologie apprise :
1. Ouvrez le fichier **`src/data/skills.js`**.
2. Dans la catégorie de votre choix (**Frontend**, **Backend**, **Outils & Méthodes**, ou **Réseaux & Cybersécurité**), ajoutez simplement un objet :
```javascript
{
  name: "Nom de la technologie (ex: TypeScript, Docker, Next.js...)",
  description: "Courte explication ou cas d'usage."
}
```
3. Sauvegardez : la nouvelle compétence apparaît immédiatement avec son badge et son compteur !

---

## ⚙️ Configuration des placeholders

Toutes les données personnelles sont centralisées dans le dossier `src/data/` :

### 1. Coordonnées et Liens Sociaux (`src/data/profile.js`)
- **Identifiant GitHub** : remplacez `https://github.com/VOTRE_IDENTIFIANT_GITHUB` par votre profil réel.
- **Identifiant LinkedIn** : remplacez `https://www.linkedin.com/in/VOTRE_IDENTIFIANT_LINKEDIN` par votre profil réel.
- **Formulaire de contact (Formspree)** : remplacez `VOTRE_ID_FORMSPREE` par l'ID fourni par votre compte gratuit [Formspree](https://formspree.io). Vos messages arriveront directement dans votre boîte email.

### 2. Ajouter vos projets réels (`src/data/projects.js`)
Ouvrez `src/data/projects.js` et décommentez ou ajoutez vos projets au format :
```javascript
{
  id: "mon-projet",
  title: "Titre du projet",
  description: "Description concise des fonctionnalités et des objectifs.",
  technologies: ["Java", "Spring Boot", "PostgreSQL"],
  githubUrl: "https://github.com/...", // optionnel ou laisser vide
  demoUrl: "https://..."               // optionnel ou laisser vide
}
```

### 3. Remplacer votre CV PDF (`public/cv.pdf`)
Déposez simplement votre véritable CV au format PDF en le nommant **`cv.pdf`** directement dans le dossier **`public/`**.

---

## 🌐 Déploiement sur Vercel

Le projet est configuré nativement pour Vercel via le fichier `vercel.json` inclus.

1. Poussez ce dépôt sur votre compte GitHub.
2. Rendez-vous sur [Vercel](https://vercel.com) et cliquez sur **Add New Project**.
3. Importez votre dépôt `Porte_Folio`.
4. Vercel détectera automatiquement la configuration **Vite** :
   - Build Command : `npm run build`
   - Output Directory : `dist`
5. Cliquez sur **Deploy**. Votre portfolio sera en ligne en moins de 2 minutes !
