/** Part de la progression accordée dès l'ouverture, puis à chaque étape réellement terminée. */
const PART_INITIALE = 0.25;
const PART_POLICES = 0.35;
const PART_PAGE = 0.4;

export interface EtatChargement {
  ecouleMs: number;
  policesPretes: boolean;
  pagePrete: boolean;
}

/**
 * Progression affichée (0 à 1) de l'écran de chargement : elle suit le vrai chargement
 * (polices, page et médias), ne va jamais plus vite que la durée minimale,
 * et atteint 1 à la durée maximale quoi qu'il arrive.
 */
export function calculerProgression(etat: EtatChargement, dureeMinMs: number, dureeMaxMs: number): number {
  if (etat.ecouleMs >= dureeMaxMs) return 1;
  const reel =
    PART_INITIALE + (etat.policesPretes ? PART_POLICES : 0) + (etat.pagePrete ? PART_PAGE : 0);
  const rythme = Math.min(1, etat.ecouleMs / dureeMinMs);
  return Math.min(reel, rythme);
}

/** Distance restante au drapeau, arrondie au mètre, pour une progression donnée. */
export function distanceRestante(progression: number, distanceDepartM: number): number {
  return Math.round(distanceDepartM * (1 - Math.min(1, Math.max(0, progression))));
}
