# Golf Store · site vitrine

Site vitrine d'un magasin de golf (pas de panier ni de paiement). Direction artistique « carnet de parcours » : voir `docs/direction-artistique.md`.
Règles appliquées : `agents/rules/README-qualite-code.md` et `agents/rules/README-design.md`.

## Installer et lancer

```bash
npm install
cp .env.example .env      # puis renseigner URL_SITE (domaine réel en production)
npm run dev               # http://localhost:3000
```

## Vérifier

```bash
npm run lint
npm run build
npm test                          # tests unitaires (Vitest) de la logique métier
npx playwright install chromium   # une seule fois
npm run test:e2e                  # parcours principal, ordinateur et mobile
```

## Stack et bibliothèques autorisées

Next.js 16 (App Router, Cache Components), TypeScript strict, Tailwind CSS 4, GSAP + ScrollTrigger (ouverture du hero), Lenis (défilement doux), Radix UI (menu mobile accessible), Lucide React (icônes), clsx + tailwind-merge. Tests : Vitest, Playwright.
Langue du code et du site : français.

## Structure

```
src/app/                  pages : accueil, /produits, pages légales, 404
src/components/sections/  une section par fichier
src/components/ui/        composants réutilisables
src/contenu/              tous les textes affichés (fr.ts, legal.ts)
src/lib/donnees/          accès aux données (magasin, catalogue, galerie, services)
src/lib/metier/           logique pure testée (horaires, contact, géométrie de l'arc)
src/hooks/                useArc, useMomentMagasin
public/videos, images     ressources (licences : docs/licences.md)
```

## Contenu à fournir avant la mise en ligne

Tout ce qui n'est pas confirmé s'affiche avec une mention « À compléter », « À confirmer » ou « Exemple ».

- `src/lib/donnees/magasin.ts` : adresse, ville, téléphone, WhatsApp, e-mail, lien d'itinéraire, horaires, raison sociale, ICE, RC.
- `src/lib/donnees/catalogue.ts` : vrais produits (`estExemple: false`), marques distribuées (la section apparaît dès que la liste n'est pas vide).
- `src/lib/donnees/vitrine.ts` : services réellement proposés (`estAConfirmer: false`).
- `src/contenu/fr.ts` : histoire du magasin (section « Le magasin »).
- `src/contenu/legal.ts` : pages légales à rédiger et à faire relire.
- Logo réel (`src/components/ui/logo.tsx`, `src/app/icon.svg`), photos du magasin, source des vidéos.
