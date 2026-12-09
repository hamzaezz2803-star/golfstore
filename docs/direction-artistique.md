# Golf Store · Proposition de direction artistique et d'UI/UX

Document de travail à valider avant le développement (étapes 1 à 3).
Les textes entre crochets `[ ]` sont à fournir par le magasin : rien ne sera inventé (règles `agents/rules/README-design.md`, §8 à §10).

---

## Étape 1 · Analyse et direction artistique

### 1.1 Ce que font les marques premium de golf (et ce qu'on en retient)

| Code observé | Ce qu'on garde | Ce qu'on évite |
|---|---|---|
| Héritage, clubs privés, culture du « green » | Calme, retenue, beaucoup d'espace, peu de couleurs | Le cliché « club house » doré, les blasons, le faux luxe |
| Sport de précision : distances, lofts, angles, scores | Une **typographie de données** lisible, des chiffres mis en scène | Les tableaux techniques illisibles |
| Photographie de paysage, lumière rasante du matin | Grandes images plein cadre, peu nombreuses, bien cadrées | Les mosaïques de photos de banque d'images |
| Sites de sport « performance » (néons, noir, glitch) | Rien | Hors sujet pour le golf |

### 1.2 Concept : « Le carnet de parcours »

Les golfeurs jouent avec un **carnet de parcours** (yardage book) et une **carte de score** : un objet imprimé, précis, plein de lignes de niveau, de numéros de trous et de distances. C'est le langage graphique propre au golf, et presque aucun site ne l'utilise.

Le site est construit comme un parcours de **9 trous** (un « aller ») :

- chaque section est un **trou numéroté** (`01` à `09`), comme dans un carnet ;
- un **motif de courbes de niveau** (le relief d'un green) sert de fil graphique : en filigrane, dans les séparations de sections, en fond du contact ;
- les informations pratiques (horaires, caractéristiques produits) sont présentées comme une **carte de score** : grille fine, chiffres condensés, alignements stricts ;
- la progression du visiteur est montrée par **une balle qui avance du départ vers le drapeau** dans la navigation.

Ambiance : *matin sur le parcours*. Lumière franche, papier crème, vert profond, des touches d'or antique. Élégant, précis, jamais tape-à-l'œil.

### 1.3 Palette

Définie une seule fois en variables CSS (thème Tailwind 4). Contrastes calculés (WCAG).

| Nom | Hex | Rôle |
|---|---|---|
| **Craie** (Warm Ivory) | `#F4F0E6` | Fond clair principal |
| **Encre** (Dark Walnut) | `#332B24` | Texte principal (12,2:1 sur Craie) |
| **Ardoise** | `#5E554B` | Texte secondaire, dérivé du noyer (6,4:1 sur Craie) |
| **Pin** (Deep Forest Green) | `#123D2B` | Fonds sombres, bouton principal (10,7:1 avec Craie) |
| **Pin clair** (Pine Green) | `#263B32` | Cartes et surfaces sur fond sombre |
| **Fairway** | `#123D2B` | Bouton principal et liens, même vert que Pin |
| **Sable** (Antique Gold) | `#C5A15B` | Couleur signature : bouton sur fond sombre, accents, texte sur Pin (5,0:1) |
| **Mousse** (Sage) | `#A8B39B` | « Bouskoura » en italique, accents sur fond sombre (5,6:1 sur Pin) |
| **Drapeau** (or foncé) | `#86632A` | Or lisible sur fond clair : numéros, onglet actif (4,8:1 sur Craie) |

Règles d'usage :
- environ 70 % Craie, 20 % Pin, 10 % le reste. L'or reste un accent : un ou deux éléments par écran ;
- sur fond Pin, l'or utilisé est Sable (#C5A15B) ; sur fond clair, c'est Drapeau (#86632A), seul or assez contrasté pour du texte ;
- aucun dégradé, sauf un voile sombre uni sur les vidéos pour garantir la lisibilité du texte ;
- statuts : succès (Fairway + icône), attention (`#9A6A0E` + icône), erreur (Drapeau + icône), toujours avec un libellé.

Le rouge vient d'ailleurs directement de votre vidéo de swing (le polo rouge sur le vert) : la palette est cohérente avec vos images.

### 1.4 Typographie

Deux familles, licence OFL (usage commercial autorisé), chargées localement avec `next/font`.

- **Newsreader** (serif éditoriale, axe de taille optique, italiques élégantes) : titres, grandes phrases, noms de catégories. Les italiques servent à souligner un mot, comme dans un magazine.
- **Archivo** (grotesque à axe de largeur) : texte courant, navigation, boutons, et surtout **les chiffres en version condensée** (numéros de trous, horaires, lofts, distances), qui donnent le côté carte de score.

Échelle : texte 17 px (mobile) / 18 px (desktop), libellés 14 px minimum, titres de section de 44 à 96 px selon l'écran, numéros de trous très grands en Archivo condensé.
Choix volontairement éloignés des polices vues partout (Inter, Playfair, Fraunces) : c'est l'un des leviers les plus forts pour ne pas « faire IA ».

### 1.5 Interactions et mouvement

Principe : **le mouvement suit le geste du golf**, lent puis précis. Peu d'animations, mais chacune a un rôle.

1. **Ouverture du hero** : la vidéo du swing occupe tout l'écran ; au défilement, elle se resserre en un cadre portrait (masque `clip-path`) qui devient la photo de la section « À propos ». Une seule transition « signature », pas une animation par section.
2. **Balle de progression** : dans la barre de navigation, une ligne fine du départ au drapeau ; la balle avance avec le défilement et le numéro du trou courant s'affiche (`Trou 03 / 09`).
3. **Survol des catégories** : la ligne survolée se décale légèrement et une photo apparaît à côté du curseur (desktop uniquement).
4. **Boutons** : soulignement qui se trace de gauche à droite, flèche qui se décale de 4 px. Rayon de 6 px, jamais de pilule.
5. **Apparitions au défilement** : les titres se révèlent ligne par ligne, une seule fois, en moins de 600 ms au total, transitions d'interface sous 200 ms.

Interdits volontaires : parallaxe, curseur personnalisé, effets « magnétiques », textes qui tournent, particules, glassmorphism.
Avec `prefers-reduced-motion` : défilement natif, aucune animation de révélation, vidéo remplacée par son image fixe avec un bouton « Lire la vidéo ».

---

## Étape 2 · Conception UI/UX

### 2.1 Navigation

- Barre fixe, transparente sur le hero, fond Craie dès qu'on défile ; logo à gauche, 5 liens au centre (desktop), bouton principal « Nous rendre visite » à droite.
- Mobile : bouton menu (44 × 44 px) qui ouvre un panneau plein écran fond Pin, liens en grande serif numérotés comme des trous, coordonnées et WhatsApp en bas.
- Lien d'évitement « Aller au contenu », navigation complète au clavier, focus visible (contour Drapeau 2 px).

### 2.2 Les 9 trous (sections)

**01 · Hero (vidéo du swing)**
- Vidéo plein écran (`16124071`, 4K), voile sombre uni, texte en bas à gauche.
- Titre précis (proposition) : « Le matériel de golf [à Ville], choisi avec vous et essayé avant d'être emporté. »
- Phrase d'appui : « Clubs, balles, sacs, chaussures et textile, avec les conseils de [l'équipe / joueurs]. »
- Un bouton principal « Nous rendre visite » (vers Contact), un lien secondaire « Voir les catégories ».
- En bas à droite, une petite « carte de score » : adresse courte et statut d'ouverture calculé en direct (« Ouvert · ferme à 19:00 », avec icône).

**02 · À propos**
- Composition asymétrique : le cadre vidéo issu du hero à gauche (5 colonnes sur 12), le texte décalé à droite, commençant plus bas.
- Une grande citation en Newsreader italique, puis l'histoire du magasin en 2 ou 3 paragraphes courts. **[Histoire réelle à fournir.]**
- Courbes de niveau en filigrane derrière le texte.

**03 · Catégories**
- Pas de cartes : un **index typographique** de 7 lignes pleine largeur : `01 Clubs`, `02 Balles`, `03 Sacs`, `04 Chaussures`, `05 Vêtements`, `06 Accessoires`, `07 Équipement d'entraînement`.
- Chaque ligne : numéro condensé, nom en grande serif, une phrase descriptive, flèche.
- Desktop : photo qui apparaît au survol. Mobile : chaque ligne s'ouvre en accordéon avec sa photo.

**04 · Notre sélection**
- Entrée en section sombre (Pin) avec la vidéo du sac vue du dessus (`9362181`) en bandeau : « Un sac complet, du driver au putter. »
- Puis une rangée de produits défilant horizontalement (glisser sur mobile, défilement épinglé sur desktop), chaque produit présenté comme une **fiche de carnet** : photo détourée sur fond Sable, nom, marque, et caractéristiques en chiffres condensés (loft, flex, poids…).
- Action par produit : « Demander en magasin », qui ouvre WhatsApp avec un message prérempli (« Bonjour, je souhaite des informations sur [produit] »). Pas de panier, pas de paiement.
- Prix affichés seulement si vous le souhaitez et s'ils sont tenus à jour. **[Liste de produits, photos et caractéristiques à fournir.]**

**05 · Nos marques**
- Logos en monochrome Encre, sur une grille fine de type carte de score ; au survol, le logo reprend sa couleur.
- **Uniquement les marques réellement distribuées** et dont vous pouvez utiliser le logo. Sinon, la section est retirée.

**06 · Pourquoi nous choisir**
- Présenté comme une **carte de score** : un tableau sobre, une ligne par service (par exemple conseil personnalisé, essai avant achat, réparation et changement de grips, commande sur demande), avec une courte explication.
- **Seulement les services réellement proposés.** Aucun chiffre, avis ou « n°1 » non vérifiable.

**07 · Galerie**
- Grille éditoriale asymétrique (formats portrait et paysage mélangés, alignés sur la grille de 12 colonnes), sans parallaxe.
- Clic : visionneuse plein écran accessible au clavier (Échap pour fermer, flèches pour naviguer).
- **Vraies photos du magasin et du matériel à fournir** (pas d'images générées présentées comme réelles).

**08 · Contact**
- Fond Pin, grand motif de courbes de niveau.
- À gauche : adresse, téléphone (« 06 12 34 56 78 »), WhatsApp, e-mail, horaires en tableau de carte de score (format 24 h), jour courant surligné.
- À droite : plan stylisé avec un drapeau sur l'emplacement du magasin + bouton « Itinéraire » vers Google Maps. Pas de carte Google intégrée : elle déposerait des cookies tiers et imposerait un bandeau cookies.
- Bouton principal : « Écrire sur WhatsApp ». Pas de formulaire de contact pour la première version (moins de données personnelles à gérer, loi 09-08). Il peut être ajouté ensuite.

**09 · Pied de page**
- Très grand logo / nom du magasin sur toute la largeur, fond Pin.
- Liens : catégories, contact, mentions légales, CGU, politique de confidentialité, politique de cookies.
- Informations de l'entreprise : raison sociale, adresse, contact, ICE, RC. **[À fournir.]**

### 2.3 Pages secondaires

- `/mentions-legales`, `/conditions-utilisation`, `/confidentialite`, `/cookies` : mise en page éditoriale simple. Le contenu décrit le vrai service ; à faire relire.
- Page 404 : un trou « hors limites », avec retour à l'accueil.

### 2.4 Responsive

- Conception **mobile d'abord** (360 px), grille de 4 colonnes sur mobile, 8 sur tablette, 12 sur desktop, espacements multiples de 8 px.
- Sur mobile : vidéo hero en 720p (ou image fixe si l'économie de données est activée), sélection en carrousel au doigt, pas d'apparition d'image au survol.

### 2.5 Technologies retenues (et écartées)

| Retenue | Pourquoi |
|---|---|
| Next.js 16, TypeScript strict, Tailwind CSS 4 | Déjà en place ; Server Components par défaut, SEO, `next/image`, `next/font` |
| shadcn/ui | Uniquement pour les primitives accessibles : menu mobile, visionneuse, accordéon. Restylés entièrement |
| Lucide React | Bibliothèque d'icônes unique |
| GSAP + ScrollTrigger | Ouverture du hero, défilement épinglé de la sélection. Gratuit, usage commercial autorisé |
| Lenis | Défilement fluide sur desktop, désactivé avec `prefers-reduced-motion` |
| Motion | Ouverture du menu, survol des catégories, petites transitions d'interface |

| Écartée | Pourquoi |
|---|---|
| Three.js, R3F, Spline, Babylon.js, OGL, PixiJS, p5.js | Sans modèle 3D réel des produits, la 3D serait décorative et alourdirait le mobile. Les vidéos font déjà l'immersion |
| Aceternity UI, Magic UI, ReactBits | Effets reconnaissables qui donnent exactement l'aspect « template IA » à éviter |
| Anime.js, Theatre.js | Redondants avec GSAP |
| Lottie, Rive | Pas d'animation illustrée prévue. À reconsidérer si un logo animé est créé |

### 2.6 Vidéos fournies

| Fichier | Contenu | Usage proposé | Traitement |
|---|---|---|---|
| `16124071_4096_2160_24fps.mp4` (15,5 s, 4K, 22 Mo) | Swing au départ, lumière de matin, polo rouge | Hero | Réencodé en 1920 px et 1280 px (WebM + MP4, sans son, ~3 Mo), image fixe AVIF, chargement après l'affichage du texte |
| `9362181-hd_1920_1080_25fps.mp4` (18 s, 1280 × 720, 7 Mo) | Sac et clubs vus du dessus, ambiance sombre | Bandeau d'entrée de « Notre sélection » | Réencodé, sans son, chargé seulement à l'approche de la section |

Leur source et leur licence seront notées dans `docs/licences.md`.

### 2.7 Organisation du code (aperçu)

```
src/app/                      pages (accueil, pages légales), layout, polices
src/components/sections/      une section par fichier (Hero, APropos, Categories…)
src/components/ui/            composants réutilisables (Bouton, NumeroTrou, CourbesNiveau…)
src/contenu/fr.ts             tous les textes affichés
src/lib/donnees/              accès aux données (produits, marques, horaires) depuis des fichiers typés
src/lib/metier/horaires.ts    calcul « ouvert / fermé », testé
src/lib/constantes.ts         durées d'animation, seuils
```

Les données (produits, marques, horaires) sont dans des fichiers typés et validés : elles pourront plus tard venir d'un CMS sans modifier les pages.

---

## Étape 3 · Ce qu'il me faut pour valider et commencer

1. **Validation du concept** « carnet de parcours », de la palette et des polices.
2. **Informations du magasin** : nom, logo (s'il existe), ville et adresse, téléphone, WhatsApp, e-mail, horaires, ICE / RC.
3. **Langues** du site : français seul, ou aussi arabe et/ou anglais ?
4. **Contenus réels** : histoire du magasin, services proposés, marques distribuées, produits à mettre en avant, photos du magasin et du matériel. En attendant, je peux construire avec des emplacements clairement marqués « à remplacer », jamais de faux contenu présenté comme réel.
5. **Source des vidéos** (Pexels ?) pour la licence.
