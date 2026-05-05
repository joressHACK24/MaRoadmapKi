# Roadmap AI/ML Engineer — suivi personnel

Application web (responsive + PWA) pour suivre la roadmap **AI/ML Engineer — 5 ans** (document Hochschule Ansbach). Les dates du PDF sont affichées avec **+1 an** pour correspondre à ton calendrier réel.

## Coût : 0 € pour l’usage prévu

- **Mode local** : aucun service externe, aucun paiement — export / import JSON si tu veux déplacer ta progression à la main.
- **Synchro automatique** : Supabase propose un **[plan Free](https://supabase.com/pricing)** (compte gratuit) avec auth + base PostgreSQL + API + temps réel dans des quotas larges pour **une roadmap personnelle**. Tu n’achètes rien dans cette app ; vérifie toujours les conditions sur le site Supabase si ta volumétrie explose un jour.
- **Hébergement du site** (optionnel) : la plupart des hébergeurs statiques ont une offre gratuite (Cloudflare Pages, Netlify, Vercel, GitHub Pages…).

## Fonctionnement

- **Sans configuration** : tout fonctionne en **local** dans le navigateur (localStorage). Tu peux exporter / importer un fichier JSON pour sauvegarder ou transférer ta progression.
- **Avec Supabase** : même **compte** sur chaque appareil → la progression est **synchronisée**. Une fois connecté, les coches « Fait » partent vers le cloud puis reviennent sur les autres écrans (**temps réel** si tu as exécuté la migration 002, sinon au retour sur l’app ou via « Télécharger depuis le cloud »).

### Tableau de bord

L’onglet **Tableau de bord** résume la progression globale, par année, par semestre et les éléments transversaux.

## Démarrage

```bash
cd roadmap-aiml
npm install
npm run dev
```

Puis ouvre l’URL affichée (souvent `http://localhost:5173`).

## Supabase (synchro multi-appareils)

1. Crée un projet sur [supabase.com](https://supabase.com).
2. **SQL — étape A** : exécute `supabase/migrations/001_task_progress.sql` dans l’éditeur SQL du dashboard.
3. **SQL — étape B (recommandé)** : exécute `supabase/migrations/002_realtime_task_progress.sql` pour que les autres appareils reçoivent les changements **sans attendre** (temps réel). Si la commande indique que la table est déjà dans la publication, tu peux ignorer.
4. **Authentication** : active *Email* (et désactive la confirmation d’e-mail en dev si tu veux tester vite : Authentication → Providers → Email).
5. Récupère l’**URL** du projet et la **clé anon** (Settings → API).
6. Copie `.env.example` vers `.env` et remplis `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
7. Redémarre `npm run dev`, inscris-toi ou connecte-toi dans l’app — **utilise le même compte** sur ordinateur, tablette et téléphone (navigateur ou PWA déployée).

## Build production

```bash
npm run build
npm run preview
```

Tu peux héberger le dossier `dist` sur n’importe quel hébergeur statique (Vercel, Netlify, Cloudflare Pages, etc.).

## Publier sur Netlify (gratuit)

Le dépôt contient un fichier **`netlify.toml`** : build `npm run build`, dossier publié `dist`, Node 20, et redirections pour la PWA / SPA.

### A. Depuis Git (recommandé)

1. Pousse le projet sur **GitHub** (ou GitLab / Bitbucket).
2. Sur [app.netlify.com](https://app.netlify.com) : **Add new site** → **Import an existing project** → choisis le dépôt.
3. Netlify détecte souvent tout seul : **Build command** `npm run build`, **Publish directory** `dist` (ou laisse `netlify.toml` faire le travail).
4. **Variables d’environnement** (obligatoire pour Supabase) : **Site settings** → **Environment variables** → ajoute exactement :
   - `VITE_SUPABASE_URL` = ton Project URL (Supabase → Settings → API)
   - `VITE_SUPABASE_ANON_KEY` = la clé **anon public** (même valeur qu’en local)
5. **Deploy** / **Trigger deploy** → une fois le build vert, ton site a une URL du type `https://ton-site.netlify.app`.

### B. Sans Git (glisser-déposer le dossier `dist`)

1. En local : `npm install` puis `npm run build` (vérifie que le `.env` rempli compile bien).
2. Netlify **Deploy manually** : envoie le dossier **`dist`** (pas la racine du repo).  
   **Limite** : il n’y a pas de build sur Netlify ; les variables `VITE_*` doivent être **injectées au moment du `npm run build` local** (ton `.env` actuel sert), puis tu uploades le `dist` généré. Préfère la méthode Git pour mettre à jour proprement.

### Supabase : autoriser l’URL Netlify

Quand l’app est en ligne, configure Supabase pour accepter ton domaine :

1. **Authentication** → **URL Configuration**
2. **Site URL** : mets `https://ton-site.netlify.app` (ou ton domaine personnalisé).
3. **Redirect URLs** : ajoute `https://ton-site.netlify.app/**` (et `http://localhost:5173/**` si tu restes en dev en local).

Sans ça, la connexion / confirmation d’e-mail peut échouer sur le site déployé.

## Progression par défaut

Au premier lancement, le **semestre 1 de l’année 1** (`y1-s1-*`) est pré-rempli en **fait** pour refléter ton état actuel (S1 terminé). Tu peux corriger les coches à tout moment.

## Références

- Document source : `roadmap_aiml_engineer_5ans.pdf` (chemin local utilisé lors de la mise en place du projet).
# MaRoadmapKi
