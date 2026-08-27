# Site Vitrine — Projet Socle Technique

Ce projet est le **socle technique** d'un site vitrine moderne, professionnel et responsive.  
Il est conçu pour être compilé en fichiers statiques et déployé facilement sur un hébergement Hostinger.

> ⚠️ **Ce dépôt contient uniquement l'infrastructure du projet.**  
> Le contenu métier (textes, images, sections, etc.) n'a pas encore été développé.

---

## 🚀 Stack Technique

- **React** — Bibliothèque UI
- **TypeScript** — Typage strict
- **Vite** — Bundler et dev server
- **Tailwind CSS v4** — Styles utilitaires
- **shadcn/ui** — Composants React modernes
- **React Router v7** — Routage SPA
- **Motion** — Animations (prêt à l'emploi)
- **React Hook Form + Zod** — Gestion des formulaires (infrastructure prête)
- **Lucide React** — Icônes
- **ESLint** — Linting

---

## 📦 Installation

```bash
# Cloner le projet
git clone <url-du-repo>
cd iberia_web_site

# Installer les dépendances
npm install
```

---

## 🛠️ Développement

```bash
# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173) dans le navigateur.

---

## 📁 Structure du projet

```
project-root/
├── public/
│   ├── images/          # Images statiques (SEO-friendly)
│   ├── .htaccess        # Configuration Apache SPA (Hostinger)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── assets/          # Assets importés par le code
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── ui/          # Composants shadcn/ui + génériques
│   │   ├── layout/      # Header, Navbar, Footer, Layout
│   │   └── sections/    # Sections métier (à remplir)
│   │
│   ├── pages/           # Pages (Home, About, Services, etc.)
│   ├── data/            # Données et types
│   ├── hooks/           # Hooks personnalisés
│   ├── lib/             # Utilitaires et constantes
│   ├── styles/          # Styles globaux et animations
│   ├── App.tsx          # Configuration des routes
│   └── main.tsx         # Point d'entrée
│
├── .env.example         # Variables d'environnement (template)
├── components.json      # Configuration shadcn/ui
├── eslint.config.js     # Configuration ESLint
├── index.html           # Point d'entrée HTML
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

---

## 🎨 Utilisation de shadcn/ui

Les composants shadcn/ui sont installés dans `src/components/ui/`.

### Composants installés

- `Button`
- `Card` (Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, CardAction)
- `Input`
- `Textarea`
- `Label`
- `Separator`

### Ajouter un nouveau composant

```bash
npx shadcn@latest add <nom-du-composant>
```

Exemple :

```bash
npx shadcn@latest add dialog
```

Le composant sera automatiquement installé dans `src/components/ui/`.

---

## 🏗️ Build de production

```bash
npm run build
```

Génère le dossier `dist/` contenant les fichiers statiques prêts pour le déploiement.

### Prévisualiser le build

```bash
npm run preview
```

---

## ☁️ Déploiement sur Hostinger

1. **Builder le projet** :
   ```bash
   npm run build
   ```

2. **Copier le contenu de `dist/`** vers le dossier `public_html/` de votre hébergement Hostinger.

   ```bash
   # Exemple via FTP ou SFTP
   dist/ → public_html/
   ```

3. **Le fichier `.htaccess`** est déjà inclus dans `public/` (et donc dans `dist/`).  
   Il permet à React Router de gérer les routes SPA côté client sur Apache.

### Configuration Hostinger

- Pas de configuration serveur supplémentaire nécessaire.
- Le `.htaccess` inclus gère la réécriture d'URL pour le routing SPA.
- Les assets sont optimisés automatiquement par Vite.

---

## 🔐 Variables d'environnement

Copier `.env.example` vers `.env` :

```bash
cp .env.example .env
```

Variables disponibles :

| Variable             | Description               |
|----------------------|---------------------------|
| `VITE_SITE_URL`      | URL du site en production |
| `VITE_CONTACT_EMAIL` | Email du formulaire de contact |

Les variables doivent être préfixées par `VITE_` pour être accessibles côté client.

---

## 📋 Commandes disponibles

| Commande           | Description                          |
|--------------------|--------------------------------------|
| `npm run dev`      | Lance le serveur de développement    |
| `npm run build`    | Compile le projet en production      |
| `npm run preview`  | Prévisualise le build localement     |
| `npm run lint`     | Vérifie le code avec ESLint          |

---

## 🌐 Routing

| Route       | Page         |
|-------------|--------------|
| `/`         | Home         |
| `/about`    | About        |
| `/services` | Services     |
| `/projects` | Projects     |
| `/contact`  | Contact      |
| `*`         | NotFound 404 |

Les routes sont configurées dans `src/App.tsx` via React Router.

---

## 🎯 Prochaines étapes (développement du site)

1. Définir le **branding** (couleurs, typographie, logo)
2. Ajouter le **contenu métier** dans `src/data/`
3. Développer les **sections** dans `src/components/sections/`
4. Configurer le **formulaire de contact** avec React Hook Form + Zod
5. Ajouter les **animations** avec Motion
6. Optimiser le **SEO** (meta par page, OG images)
7. Ajouter des **images optimisées**

---

## 🤝 Bonnes pratiques

- Composants courts et responsabilité unique
- TypeScript strict — pas de `any`, pas de `@ts-ignore`
- HTML sémantique et accessibilité (WCAG)
- `prefers-reduced-motion` respecté
- Architecture évolutive et maintenable
