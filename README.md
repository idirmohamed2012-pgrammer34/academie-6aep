# Académie Olympiades & Labo 6AEP

Monorepo : application élève (`apps/eleve`) + portail suivi parent/prof (`apps/suivi`), partagé via `packages/shared`, backend Supabase.

## Structure

```
academie-6aep/
├── apps/
│   ├── eleve/          # App élève (chapitres, quiz, épreuves, labo, carnet d'erreurs, i18n)
│   └── suivi/          # Portail Parent / Professeur (Realtime + CSV)
├── packages/
│   └── shared/         # Types, client Supabase, données pédagogiques, i18n, offline queue
└── supabase/
    └── migrations/
        └── 001_init.sql
```

## Prérequis

- Node.js ≥ 18
- Compte Supabase
- Compte Vercel

## 1. Supabase

1. Crée un projet Supabase.
2. SQL Editor → exécute `supabase/migrations/001_init.sql`.
3. Authentication → Providers → Email (et optionnellement Magic Link).
4. Authentication → URL Configuration :
   - Site URL (élève) : `https://ton-app-eleve.vercel.app`
   - Redirect URLs :  
     `https://ton-app-eleve.vercel.app/**`  
     `https://ton-app-suivi.vercel.app/**`  
     `http://localhost:5173/**`  
     `http://localhost:5174/**`

Récupère :
- `Project URL` → `VITE_SUPABASE_URL`
- `anon public` key → `VITE_SUPABASE_ANON_KEY`

## 2. Variables d'environnement

Dans chaque app (`apps/eleve/.env` et `apps/suivi/.env`) :

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

## 3. Développement local

```bash
npm install
npm run dev:eleve   # http://localhost:5173
npm run dev:suivi   # http://localhost:5174
```

## 4. Déploiement Vercel (2 projets, même dépôt)

### Projet 1 — Élève
- **Root Directory** : `apps/eleve`
- **Framework** : Vite
- **Build Command** : `cd ../.. && npm install && npm run build -w packages/shared && npm run build -w apps/eleve`
- **Output Directory** : `dist`
- **Env** : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

### Projet 2 — Suivi
- **Root Directory** : `apps/suivi`
- **Framework** : Vite
- **Build Command** : `cd ../.. && npm install && npm run build -w packages/shared && npm run build -w apps/suivi`
- **Output Directory** : `dist`
- **Env** : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (mêmes valeurs)

Ajoute les URLs de production dans Supabase Auth Redirect URLs.

## Rôles

- **Élève** : inscription / connexion, progression, quiz, épreuves, carnet d'erreurs, labo.
- **Parent / Prof** : inscription avec rôle `guardian`, liaison via code d'invitation généré par l'élève, lecture seule Realtime + export CSV.
